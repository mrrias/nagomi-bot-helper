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
    try {
        await client.start();
        console.log("[BUG-BOT] Bot started successfully.");
        await client.uploadCommands();
        console.log("[BUG-BOT] Application commands uploaded successfully.");
    }
    catch (error) {
        console.error("[BUG-BOT] Failed to start:", error);
        process.exitCode = 1;
    }
}
void startBot();
export { client };
