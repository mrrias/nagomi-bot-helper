import {
    ComponentCommand,
    type ComponentContext,
    MessageFlags,
    PermissionFlagsBits
} from "seyfert";
import {
    getTicketDetails,
    prepareTicketClose,
    sendTicketTranscript
} from "../../tickets/closing.js";
import { canCloseTicket } from "../../tickets/types.js";

// close ticket component

export default class CloseTicket extends ComponentCommand {
    componentType = "Button" as const;
    customId = /^ticket:close:\d+$/;

    async run(ctx: ComponentContext<"Button">) {
        if (!ctx.inGuild()) {
            await ctx.write({
                content: "This ticket can only be closed in a server.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }

        const ownerId = ctx.customId.split(":")[2];
        await ctx.deferUpdate();
        let ticketClosed = false;
        let transcriptSent = false;

        try {
            const guild = await ctx.guild();
            const details = await getTicketDetails(guild, ctx.channelId);
            if (!details.valid) {
                await ctx.followup({
                    content: details.message,
                    flags: MessageFlags.Ephemeral
                });
                return;
            }

            if (details.ownerId !== ownerId) {
                await ctx.followup({
                    content: "This button does not belong to this ticket.",
                    flags: MessageFlags.Ephemeral
                });
                return;
            }

            const isAdministrator =
                ctx.member.permissions.has(PermissionFlagsBits.Administrator);
            if (!canCloseTicket(details.ticketType, ctx.member.roles.keys, isAdministrator)) {
                await ctx.followup({
                    content: "You do not have permission to close this type of ticket.",
                    flags: MessageFlags.Ephemeral
                });
                return;
            }

            const ticket = await prepareTicketClose(
                ctx.client,
                guild,
                ctx.channelId,
                details
            );
            if (!ticket.valid) {
                await ctx.followup({
                    content: ticket.message,
                    flags: MessageFlags.Ephemeral
                });
                return;
            }

            await sendTicketTranscript(ctx.client, ctx.channelId, ticket, ctx.author);
            transcriptSent = true;
            await guild.channels.delete(ctx.channelId, `Ticket closed by ${ctx.author.username}`);
            ticketClosed = true;

            ctx.client.logger.info(
                `[TICKETS] Closed channel ${ctx.channelId}, sent transcript to ${ticket.logChannelId}, owner ${ticket.ownerId}, closed by ${ctx.author.id}, guild ${ctx.guildId}`
            );
        } catch (error) {
            console.error("[TICKETS] Failed to close ticket:", error);

            if (ticketClosed) {
                if (!transcriptSent) {
                    ctx.client.logger.error(
                        `[TICKETS] Channel ${ctx.channelId} was closed but its transcript was not sent.`
                    );
                }
                return;
            }

            await ctx.followup({
                content: transcriptSent
                    ? "The transcript was saved, but the ticket channel could not be deleted. Please contact a server administrator."
                    : "The ticket could not be closed. Please contact a server administrator.",
                flags: MessageFlags.Ephemeral
            });
        }
    }
}
