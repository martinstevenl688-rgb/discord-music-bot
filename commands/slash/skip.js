const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('skip')
        .setDescription('Skips the current song and plays the next track in the queue'),
    async execute(interaction) {
        const queue = interaction.client.distube.getQueue(interaction);
        if (!queue) return interaction.reply('There is nothing in the queue!');
        await interaction.reply(`Skipped: ${queue.songs[0].name}`);
        queue.skip();
    },
};