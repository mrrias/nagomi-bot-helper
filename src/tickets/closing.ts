import {
    AttachmentBuilder,
    ChannelType,
    type GuildStructure,
    type UsingClient
} from "seyfert";
import {
    isTicketType,
    ticketTypeLabels,
    type TicketType
} from "./types.js";

// transcript creation

const messagesPerPage = 100;

export type TicketClosePreparation =
    | {
        valid: true;
        ownerId: string;
        channelName: string;
        ticketType: TicketType;
        logChannelId: string;
        transcript: string;
    }
    | {
        valid: false;
        message: string;
    };

export type TicketDetails =
    | {
        valid: true;
        ownerId: string;
        channelName: string;
        ticketType: TicketType;
    }
    | {
        valid: false;
        message: string;
    };

async function createTranscript(client: UsingClient, channelId: string) {
    const messages = [];
    let before: string | undefined;

    while (true) {
        const page = await client.messages.list(channelId, {
            limit: messagesPerPage,
            ...(before ? { before } : {})
        });

        if (page.length === 0) {
            break;
        }

        messages.push(...page);
        before = page[page.length - 1].id;

        if (page.length < messagesPerPage) {
            break;
        }
    }

    messages.sort((left, right) => {
        const leftId = BigInt(left.id);
        const rightId = BigInt(right.id);
        return leftId < rightId ? -1 : leftId > rightId ? 1 : 0;
    });

    return messages.map(message => {
        const timestamp = message.timestamp
            ? new Date(message.timestamp).toISOString()
            : "unknown time";
        const attachments = message.attachments.map(
            attachment => `[Attachment: ${attachment.filename}] ${attachment.url}`
        );

        return [
            `[${timestamp}] ${message.author.username} (${message.author.id})`,
            message.content || "[no text content]",
            ...attachments
        ].join("\n");
    }).join("\n\n") || "No messages were found in this ticket.";
}



// ticket close preparation

export async function getTicketDetails(
    guild: GuildStructure<"api" | "cached">,
    channelId: string
): Promise<TicketDetails> {
    const channel = await guild.channels.fetch(channelId);
    if (
        !("topic" in channel) ||
        typeof channel.topic !== "string"
    ) {
        return {
            valid: false,
            message: "This channel is not an open ticket."
        };
    }

    const topicMatch =
        /^nagomi-ticket-owner:(\d+)(?::type:(apply|report|partner|help))?$/.exec(channel.topic);
    if (!topicMatch) {
        return {
            valid: false,
            message: "This channel is not an open ticket."
        };
    }

    const ownerId = topicMatch[1];
    const topicType = topicMatch[2];
    const nameType = channel.name?.split("-", 1)[0];
    const typeValue = topicType ?? nameType;
    if (typeof typeValue !== "string" || !isTicketType(typeValue)) {
        return {
            valid: false,
            message: "This ticket has invalid type details."
        };
    }

    return {
        valid: true,
        ownerId,
        channelName: channel.name ?? channelId,
        ticketType: typeValue
    };
}

export async function prepareTicketClose(
    client: UsingClient,
    guild: GuildStructure<"api" | "cached">,
    channelId: string,
    details: Extract<TicketDetails, { valid: true }>
): Promise<TicketClosePreparation> {
    const logChannelId = process.env.TICKET_LOG_CHANNEL_ID;
    if (!logChannelId) {
        return {
            valid: false,
            message: "Ticket logging is not configured. Ask an administrator to set TICKET_LOG_CHANNEL_ID."
        };
    }

    if (logChannelId === channelId) {
        return {
            valid: false,
            message: "The ticket log channel must be separate from the ticket channel."
        };
    }

    const logChannel = await client.channels.fetch(logChannelId);
    if (
        logChannel.type !== ChannelType.GuildText ||
        !("guildId" in logChannel) ||
        logChannel.guildId !== guild.id
    ) {
        return {
            valid: false,
            message: "TICKET_LOG_CHANNEL_ID must point to a text channel in this server."
        };
    }

    return {
        valid: true,
        ownerId: details.ownerId,
        channelName: details.channelName,
        ticketType: details.ticketType,
        logChannelId,
        transcript: await createTranscript(client, channelId)
    };
}



// transcript delivery

export async function sendTicketTranscript(
    client: UsingClient,
    channelId: string,
    ticket: Extract<TicketClosePreparation, { valid: true }>,
    closer: { id: string; username: string }
) {
    await client.messages.write(ticket.logChannelId, {
        content:
            `## Ticket transcript\n` +
            `**Type:** ${ticketTypeLabels[ticket.ticketType]}\n` +
            `**Channel:** #${ticket.channelName} (${channelId})\n` +
            `**Owner ID:** ${ticket.ownerId}\n` +
            `**Closed by:** ${closer.username} (${closer.id})`,
        files: [
            new AttachmentBuilder()
                .setName(`ticket-${channelId}-transcript.txt`)
                .setFile("buffer", Buffer.from(ticket.transcript, "utf8"))
        ]
    });
}
