var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Declare, Command, MessageFlags } from "seyfert";
import { createChannelGuide } from "../../components/channelGuide.js";
// channels command
let ChannelsCommand = class ChannelsCommand extends Command {
    async run(ctx) {
        if (!ctx.inGuild()) {
            await ctx.write({
                content: "The channel guide can only be viewed in a server.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        await ctx.write({
            components: [createChannelGuide()],
            flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
        });
    }
};
ChannelsCommand = __decorate([
    Declare({
        name: "channels",
        description: "View the server channel guide. (member guide command)"
    })
], ChannelsCommand);
export default ChannelsCommand;
