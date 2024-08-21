import { EmbedBuilder, TextChannel } from "discord.js"
import { client } from ".";
export const tokenChannelId = "1266727627486662728";
export const offerChannelId = "1251511960550244405";
export const sendChannelEmbed = (embed: EmbedBuilder, channelId: string) => {
    try {
        const channel = client.channels.cache.get(channelId) as TextChannel;
        if (channel) {
            channel.send({ embeds: [embed] });
        }
    } catch (error) {
        console.log(error);
    }
}

export const sendUserEmbed = async (embed: EmbedBuilder, userId: string) => {
    try {
        const user = await client.users.fetch(userId);
        if (user) {
            user.send({ embeds: [embed] });
        }
    } catch (error) {
        console.log(error);
    }
}