// 1.0
import "dotenv/config";
import { ActivityType, Client, PresenceUpdateStatus } from "seyfert";
const client = new Client({
    presence: () => ({
        status: PresenceUpdateStatus.Online,
        activities: [{
                name: "Use /bug to report an issue",
                type: ActivityType.Streaming
            }],
        since: Date.now(),
        afk: false
    })
});
process.on("unhandledRejection", reason => {
    console.error("[BUG-BOT] Unhandled promise rejection:", reason);
});
process.on("uncaughtException", error => {
    console.error("[BUG-BOT] Uncaught exception:", error);
    process.exit(1);
});
async function startBot() {
    if (!process.env.BOT_TOKEN?.trim()) {
        console.error("[BUG-BOT] BOT_TOKEN is required. Add it to the .env file.");
        process.exitCode = 1;
        return;
    }
    try {
        await client.start();
        console.log("[BUG-BOT] Bot started successfully.");
        await client.uploadCommands();
        console.log("[BUG-BOT] Application commands uploaded successfully.");
    }
    catch (error) {
        console.error("[BUG-BOT] Failed to start:", error);
        process.exit(1);
    }
}
void startBot();
export { client };
