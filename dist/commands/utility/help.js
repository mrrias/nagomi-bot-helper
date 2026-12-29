var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Declare, Command, TextDisplay, Container, Separator, MessageFlags } from "seyfert";
import { embedColor } from "../../components/variables/varMain.js";
// help message
const guideContainer = new Container()
    .setColor(embedColor)
    .addComponents(new TextDisplay().setContent("# Welcome to the Nagomi!\n\n" +
    "Here is everything you need to know to get started and navigate your way around."), new Separator().setDivider(true), new TextDisplay().setContent("### Useful Channels\n" +
    "* https://discord.com/channels/1376928479160963083/1551550700373278801 \n" +
    "* https://discord.com/channels/1376928479160963083/1379535229278097661 \n" +
    "* https://discord.com/channels/1376928479160963083/1376928550371725422 \n" +
    "* https://discord.com/channels/1376928479160963083/1461377727994138664 \n" +
    "* https://discord.com/channels/1376928479160963083/1574987129887400026"), new Separator().setDivider(true), new TextDisplay().setContent("### Useful Bot Commands\n" +
    "* `/help` brings up a general guide.\n" +
    "* `/commands` brings up a list of all slash commands.\n" +
    "* `/channels` opens a full list of server channels.\n" +
    "* `/bug-report` notifies developers if you have found a bug in the bot."), new Separator().setDivider(true), new TextDisplay().setContent("### Links\n" +
    "* [**Server Website**](https://mrrias.github.io/nagomi/)\n" +
    "* [**GitHub Repo**](https://github.com/mrrias/nagomi-bot)\n" +
    "* [**Head Developer**](https://github.com/mrrias)"));
// help command
let ServerGuideCommand = class ServerGuideCommand extends Command {
    async run(ctx) {
        await ctx.write({
            components: [guideContainer],
            flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
        });
    }
};
ServerGuideCommand = __decorate([
    Declare({
        name: "help",
        description: "Get a general guide for Nagomi."
    })
], ServerGuideCommand);
export default ServerGuideCommand;
