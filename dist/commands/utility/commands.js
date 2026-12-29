var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Declare, Command, Container, TextDisplay, Separator, MessageFlags } from "seyfert";
import { embedColor } from "../../components/variables/varMain.js";
import { slashCommands } from "../../components/variables/varCmds.js";
// slash commands command
let SlashCommandsCommand = class SlashCommandsCommand extends Command {
    async run(ctx) {
        const categories = ["Utility", "Tickets", "Admin"];
        const container = new Container()
            .setColor(embedColor);
        container.addComponents(new TextDisplay().setContent("# Nagomi Slash Commands\n\n" +
            "The commands currently available to this bot are listed below."), new Separator().setDivider(true));
        for (const category of categories) {
            const commands = slashCommands.filter(command => command.category === category);
            const commandList = commands.map(command => {
                const permission = command.permissions
                    ? ` - *${command.permissions}*`
                    : "";
                return `\`${command.usage}\` — ${command.description}${permission}`;
            }).join("\n");
            container.addComponents(new TextDisplay().setContent(`### ${category}\n${commandList}`));
        }
        await ctx.write({
            components: [container],
            flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
        });
    }
};
SlashCommandsCommand = __decorate([
    Declare({
        name: "commands",
        description: "View a list of every slash command."
    })
], SlashCommandsCommand);
export default SlashCommandsCommand;
