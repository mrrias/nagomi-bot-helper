# Nagomi Bot Helper

Discord bot built with Seyfert and TypeScript. It provides utility commands,
bug reporting, a channel guide, and private support tickets.

## Setup

1. Install Node.js and npm.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and set the IDs and bot token for your server.
4. In the Discord Developer Portal, enable the **Message Content Intent**. Invite
   the bot with `bot` and `applications.commands` scopes and permissions to view,
   send messages, manage channels, attach files, and embed links.
5. Build and start the bot:

   ```sh
   npm run build
   npm start
   ```

`npm run dev` builds and starts the bot in one step. Application commands are
uploaded on startup. Keep `.env` private and never commit the bot token.

## Configuration

See [.env.example](./.env.example). `BOT_TOKEN`, `STAFF_ROLE_ID`, `MOD_ROLE_ID`,
`ADMIN_ROLE_ID`, `PARTNER_ROLE_ID`, `DEV_USER_ID`, `BUG_LOGGING_CHANNEL`, and
`TICKET_LOG_CHANNEL_ID` need to be configured for the corresponding features
to work. `TICKET_CATEGORY_ID` is optional, and `BUG_TARGET_CHANNEL_ID` has a
built-in default.
The bug archive channel and ticket transcript channel must be text channels the
bot can post in; the ticket transcript channel must be in the same server as
the tickets.

Help tickets ping Staff and are closable by Staff or Mod. Report tickets ping
Mod and are closable by Mod. Apply tickets ping Admin. Partner tickets are
visible to Partner Managers but do not ping them; Partner Managers can close
those tickets. Admin can access and close every ticket type. Bug reports ping
`DEV_USER_ID`, and only that user can use the bug report action buttons.
Ticket role overwrites are applied when a ticket is created; existing open
tickets are not migrated automatically.

The currently implemented application commands are `/bug-report`, `/channels`,
`/commands`, `/help`, `/guide`, `/panel`, and `/close`.