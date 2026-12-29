import {
    Command,
    Declare,
    MessageFlags,
    PermissionFlagsBits,
    type CommandContext
} from "seyfert";
import {
    getTicketDetails,
    prepareTicketClose,
    sendTicketTranscript
} from "../../tickets/closing.js";
import { canCloseTicket } from "../../tickets/types.js";

@Declare({
    name: "close",
    description: "[ STAFF ] Close the current ticket."
})
export default class CloseTicketCommand extends Command {
    async run(ctx: CommandContext) {
        if (!ctx.inGuild()) {
            await ctx.write({
                content: "Tickets can only be closed in a server.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }

        await ctx.deferReply(true);
        let transcriptSent = false;

        try {
            const guild = await ctx.guild();
            const details = await getTicketDetails(guild, ctx.channelId);
            if (!details.valid) {
                await ctx.editOrReply({ content: details.message });
                return;
            }

            const isAdministrator =
                ctx.member.permissions.has(PermissionFlagsBits.Administrator);
            if (!canCloseTicket(details.ticketType, ctx.member.roles.keys, isAdministrator)) {
                await ctx.editOrReply({
                    content: "You do not have permission to close this type of ticket."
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
                await ctx.editOrReply({ content: ticket.message });
                return;
            }

            await ctx.editOrReply({
                content: "Saving the transcript and closing this ticket."
            });
            await sendTicketTranscript(ctx.client, ctx.channelId, ticket, ctx.author);
            transcriptSent = true;
            await guild.channels.delete(
                ctx.channelId,
                `Ticket closed by ${ctx.author.username}`
            );

            ctx.client.logger.info(
                `[TICKETS] Closed channel ${ctx.channelId}, sent transcript to ${ticket.logChannelId}, owner ${ticket.ownerId}, closed by ${ctx.author.id}, guild ${ctx.guildId}`
            );
        } catch (error) {
            ctx.client.logger.error("[TICKETS] Failed to close ticket.", error);
            await ctx.editOrReply({
                content: transcriptSent
                    ? "The transcript was saved, but the ticket channel could not be deleted. Please contact a server administrator."
                    : "The ticket could not be closed. Please contact a server administrator."
            });
        }
    }
}
