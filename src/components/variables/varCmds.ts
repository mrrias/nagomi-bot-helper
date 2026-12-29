// slash command type

export interface SlashCommandInfo {
    name: string;
    description: string;
    category: "Utility" | "Tickets" | "Admin";
    usage: string;
    permissions?: string;
}



// slash command definitions

export const slashCommands = [
    {
        name: "help",
        description: "Get a general guide for Nagomi.",
        category: "Utility",
        usage: "/help"
    },
    {
        name: "channels",
        description: "View the server channel guide.",
        category: "Utility",
        usage: "/channels"
    },
    {
        name: "commands",
        description: "View a list of every slash command.",
        category: "Utility",
        usage: "/commands"
    },
    {
        name: "bug-report",
        description: "Report a bug to the head developer.",
        category: "Utility",
        usage: "/bug-report"
    },
    {
        name: "panel",
        description: "Create the support ticket panel.",
        category: "Tickets",
        usage: "/panel",
        permissions: "Administrator"
    },
    {
        name: "guide",
        description: "Post the server channel guide.",
        category: "Admin",
        usage: "/guide",
        permissions: "Administrator"
    },
    {
        name: "close",
        description: "Close the current ticket.",
        category: "Tickets",
        usage: "/close",
        permissions: "Assigned ticket staff or Administrator"
    },
] satisfies readonly SlashCommandInfo[];