import { Client, IntentsBitField } from "discord.js";
import { DISCORD_BOT_TOKEN } from "../utils/env";
export const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
        IntentsBitField.Flags.DirectMessages,
    ]
});
(async () => {
    try {
        await client.login(DISCORD_BOT_TOKEN);
        client.on("ready", async (c) => {
            console.log(`[discord]: ${c.user.tag} is ready!!`);
        })
    } catch (error: any) {
        console.log(`[discord err]: ${error.message}`)
    }
})()