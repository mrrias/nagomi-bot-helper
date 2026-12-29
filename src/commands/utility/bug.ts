import {
  ActionRow,
  Button,
  ButtonStyle,
  Command,
  Declare,
  Embed,
  FileUpload,
  Label,
  MessageFlags,
  Modal,
  TextInput,
  TextInputStyle,
  type CommandContext,
  type ModalContext
} from "seyfert";

const targetChannelId =
  process.env.BUG_TARGET_CHANNEL_ID ?? "1581831051758538812";
const devUserId = process.env.DEV_USER_ID;

@Declare({
  name: "bug-report",
  description: "Report a bug to the developer team."
})
export default class BugReportCommand extends Command {
  async run(ctx: CommandContext) {
    const modal = new Modal()
      .setCustomId("bug-report")
      .setTitle("Report a bug")
      .setComponents([
        new Label()
          .setLabel("Describe the bug")
          .setComponent(
            new TextInput()
              .setCustomId("bug-report:reason")
              .setStyle(TextInputStyle.Paragraph)
              .setPlaceholder("Describe what happened and how to reproduce it.")
              .setLength({ min: 1, max: 1500 })
              .setRequired(true)
          ),
        new Label()
          .setLabel("Screenshot")
          .setComponent(
            new FileUpload()
              .setCustomId("bug-report:screenshot")
              .setFileTypes("image")
              .setMinValues(0)
              .setMaxValues(1)
              .setRequired(false)
          )
      ]);

    await ctx.modal(modal);
  }
}

export async function sendBugReport(
  ctx: CommandContext | ModalContext,
  reason: string,
  screenshot?: string
) {
  if (!devUserId) {
    ctx.client.logger.error("[BUG-REPORT] DEV_USER_ID is not configured.");
    await ctx.write({
      content: "Bug reporting is not configured. Please contact a server administrator.",
      flags: MessageFlags.Ephemeral
    });
    return;
  }

  try {
    const embed = new Embed()
      .setColor(0xff99e9)
      .setTitle("Bug Report")
      .setDescription(reason)
      .setFields([{
        name: "Reported by",
        value: `<@${ctx.author.id}> (${ctx.author.username})`
      }])
      .setTimestamp();

    if (screenshot) {
      embed.setImage(screenshot);
    }

    await ctx.client.messages.write(targetChannelId, {
      content: `<@${devUserId}>`,
      allowed_mentions: {
        parse: [],
        users: [devUserId]
      },
      embeds: [embed],
      components: bugReportComponents()
    });

    await ctx.write({
      content: "Your bug report has been successfully sent!",
      flags: MessageFlags.Ephemeral
    });
  } catch (error) {
    ctx.client.logger.error("[BUG-REPORT] Failed to send a bug report.", error);
    await ctx.write({
      content: "Failed to send the bug report. Please try again later.",
      flags: MessageFlags.Ephemeral
    });
  }
}

function bugReportComponents() {
  const doneButton = new Button()
    .setCustomId("bug-report:done")
    .setLabel("Done")
    .setStyle(ButtonStyle.Success);
  const dismissButton = new Button()
    .setCustomId("bug-report:dismiss")
    .setLabel("Dismiss")
    .setStyle(ButtonStyle.Danger);

  return [
    new ActionRow<Button>().setComponents([doneButton, dismissButton])
  ];
}
