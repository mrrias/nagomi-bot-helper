var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ActionRow, Command, Container, Declare, MessageFlags, PermissionFlagsBits, StringSelectMenu, TextDisplay } from "seyfert";
import { embedColor } from "../../components/variables/varMain.js";
import { ticketTypeLabels } from "../../tickets/types.js";
const ticketTypes = ["apply", "report", "partner", "help"];
const descriptions = {
    apply: "Apply for staff positions.",
    report: "Report another member to staff for breaking server rules.",
    partner: "Discuss partnership with our server.",
    help: "General inquiries or matters that do not fit another category."
};
const panel = new Container()
    .setColor(embedColor)
    .addComponents(new TextDisplay().setContent("# Nagomi Ticket\n" +
    "-# Select an option below to open a ticket. Only one ticket can be open at a time.\n" +
    "### Apply\n```Apply for staff positions.```\n" +
    "### Report\n```Report another member to staff for breaking server rules.```\n" +
    "### Partner\n```Discuss partnership with our server.```\n" +
    "### Help\n```General inquiries or matters that do not fit another category.```"));
const selectMenu = new StringSelectMenu()
    .setCustomId("ticket:category")
    .setPlaceholder("Choose a ticket type")
    .setValuesLength({ min: 1, max: 1 })
    .setOptions(ticketTypes.map(value => ({
    label: ticketTypeLabels[value],
    value,
    description: descriptions[value]
})));
const panelComponents = [
    panel,
    new ActionRow().setComponents([selectMenu])
];
let TicketPanelCommand = class TicketPanelCommand extends Command {
    async onPermissionsFail(ctx) {
        await ctx.write({
            content: "Only server administrators can create the ticket panel.",
            flags: MessageFlags.Ephemeral
        });
    }
    async run(ctx) {
        if (!ctx.inGuild()) {
            await ctx.write({
                content: "The ticket panel can only be created in a server.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        if (!ctx.member.permissions.has(PermissionFlagsBits.Administrator)) {
            await ctx.write({
                content: "Only server administrators can create the ticket panel.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        await ctx.deferReply(true);
        try {
            await ctx.client.messages.write(ctx.channelId, {
                components: panelComponents,
                flags: MessageFlags.IsComponentsV2
            });
            ctx.client.logger.info(`[TICKETS] Panel posted in channel ${ctx.channelId} by user ${ctx.author.id} in guild ${ctx.guildId}`);
            await ctx.deleteResponse();
        }
        catch (error) {
            ctx.client.logger.error("[TICKETS] Failed to post ticket panel.", error);
            await ctx.editOrReply({
                content: "The ticket panel could not be posted. Please try again or contact a server administrator."
            });
        }
    }
};
TicketPanelCommand = __decorate([
    Declare({
        name: "panel",
        description: "[ ADMIN ] Create the support ticket panel.",
        defaultMemberPermissions: ["Administrator"]
    })
], TicketPanelCommand);
export default TicketPanelCommand;
