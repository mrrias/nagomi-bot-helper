# Nagomi Bot Helper

A TypeScript Discord bot built with Seyfert that accepts bug reports through a
`/bug` command.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `BOT_TOKEN` to your Discord bot token.
4. Set `BUG_LOGGING_CHANNEL` to the channel where resolved reports should be
   archived.
5. Optionally override `BUG_TARGET_CHANNEL_ID` and
   `BUG_REPORT_RECIPIENT_ID`.
6. Run `npm run dev`.

The bot uploads application commands when it starts. The bot account needs
permission to send messages in the target and logging channels, and to delete
messages in the target channel.
