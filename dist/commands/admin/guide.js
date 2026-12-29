var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Command, Declare, MessageFlags, PermissionFlagsBits } from "seyfert";
import { createChannelGuide } from "../../components/channelGuide.js";
let ServerGuideCommand = class ServerGuideCommand extends Command {
    async onPermissionsFail(ctx) {
        await ctx.write({
            content: "Only server administrators can post the channel guide.",
            flags: MessageFlags.Ephemeral
        });
    }
    async run(ctx) {
        if (!ctx.inGuild()) {
            await ctx.write({
                content: "The channel guide can only be posted in a server.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        if (!ctx.member.permissions.has(PermissionFlagsBits.Administrator)) {
            await ctx.write({
                content: "Only server administrators can post the channel guide.",
                flags: MessageFlags.Ephemeral
            });
            return;
        }
        await ctx.deferReply(true);
        try {
            await ctx.client.messages.write(ctx.channelId, {
                components: [createChannelGuide()],
                flags: MessageFlags.IsComponentsV2
            });
            await ctx.deleteResponse();
        }
        catch (error) {
            ctx.client.logger.error("[GUIDE] Failed to post the channel guide.", error);
            await ctx.editOrReply({
                content: "The channel guide could not be posted. Please try again or contact a server administrator."
            });
        }
    }
};
ServerGuideCommand = __decorate([
    Declare({
        name: "guide",
        description: "[ ADMIN ] Post the server channel guide.",
        defaultMemberPermissions: ["Administrator"]
    })
], ServerGuideCommand);
export default ServerGuideCommand;
