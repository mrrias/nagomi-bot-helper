import { ComponentCommand, MessageFlags } from "seyfert";
const targetChannelId = process.env.BUG_TARGET_CHANNEL_ID ?? "1581831051758538812";
export default class BugReportStatus extends ComponentCommand {
    componentType = "Button";
    customId = /^bug-report:(done|dismiss)$/;
    async run(ctx) {
        const loggingChannelId = process.env.BUG_LOGGING_CHANNEL;
        if (ctx.channelId !== targetChannelId) {
            await ctx.write({
                content: "Bug report buttons can only be used in the bug report channel.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        if (!loggingChannelId) {
            await ctx.write({
                content: "Bug report logging is not configured. Set BUG_LOGGING_CHANNEL.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        const isDone = ctx.customId === "bug-report:done";
        const status = isDone ? "Done" : "Dismissed (False Report)";
        const embed = ctx.message.embeds[0]?.toBuilder();
        if (!embed) {
            await ctx.write({
                content: "This bug report is no longer available.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        await ctx.deferUpdate();
        try {
            embed.setColor(isDone ? 0x57f287 : 0xfee75c);
            await ctx.client.messages.write(loggingChannelId, {
                embeds: [embed]
            });
            await ctx.message.delete();
            await ctx.followup({
                content: `The bug report was archived as ${status} and deleted.`,
                flags: MessageFlags.Ephemeral
            });
        }
        catch (error) {
            ctx.client.logger.error(`[BUG-REPORT] Failed to archive a bug report as ${status}.`, error);
            await ctx.followup({
                content: "Failed to archive and delete the bug report. Please try again.",
                flags: MessageFlags.Ephemeral
            });
        }
    }
}
