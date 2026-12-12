// {+} shield — bot Discord style CrowBot, hébergement Render (gratuit)
// Le token vient UNIQUEMENT de la variable d'environnement DISCORD_TOKEN
// définie dans Render. Ne mets JAMAIS le token dans ce fichier ni sur GitHub.
const http = require('http');
const { Client, GatewayIntentBits, PermissionsBitField, EmbedBuilder } = require('discord.js');

const PREFIX = '+';
const OWNER_ID = '846682748994191400'; // Architect, seule personne autorisee
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
  ],
});

// Petit serveur web : Render gratuit exige un port ouvert.
const port = process.env.PORT || 3000;
http.createServer((req, res) => { res.writeHead(200); res.end('{+} shield en ligne'); })
  .listen(port, () => console.log('Serveur web sur le port ' + port));

const ENCYCLOPEDIE = [
  '◈ **ENCYCLOPÉDIE DES COMMANDES {+} shield** ◈',
  '',
  '**Général**',
  '`+aide` / `+help` — affiche l\'aide courte',
  '`+encyclopedie` — cette encyclopédie complète',
  '`+ping` — latence du bot en millisecondes',
  '`+wiki` — lien du wiki Genshin Impact',
  '',
  '**Jeux et fun**',
  '`+pileouface` — lance une pièce',
  '`+dé` / `+de` — lance un dé de 1 à 6',
  '`+dire <texte>` — le bot répète ton texte (500 caractères max)',
  '',
  '**Infos**',
  '`+serveur` — nom, membres, création et propriétaire du serveur',
  '`+userinfo [@membre]` — infos d\'un membre, ou les tiennes sans mention',
  '`+avatar [@membre]` — photo de profil en grand',
  '',
  '**Modération** (tes permissions Discord sont vérifiées)',
  '`+clear <1-100>` — supprime les derniers messages du canal',
  '`+kick @membre [raison]` — expulse un membre',
  '`+ban @membre [raison]` — bannit un membre',
  '`+timeout @membre <minutes> [raison]` — mute temporaire',
  '',
  '👑 Règle : seul Architect peut utiliser {+} shield. Toute autre personne est ignorée et son message t\'est transmis en DM.',
].join('\n');

client.once('ready', async () => {
  console.log('Connecté en tant que ' + client.user.tag);
  client.user.setActivity('+aide | {+} shield');
  try {
    const owner = await client.users.fetch(OWNER_ID);
    await owner.send("◈ JOURNAL AERION NEWS — Samedi 12 décembre 2026 ◈\n\n🌤️ MÉTÉO MARSEILLE\nSoleil, 12°C cet après-midi, vent de nord-ouest ~20 km/h, rafales ~37 km/h, vigilance vent modéré jusqu'à minuit. Ce soir ciel dégagé, 5 à 7°C. Demain dimanche : soleil, jusqu'à 15°C.\n\n⚽ FOOTBALL\nAujourd'hui 17h15 : PSG – Paris FC. Ce soir 20h45 : Nice – Lens, Le Havre – Le Mans, Brest – Troyes, Angers – Strasbourg.\nDemain le gros match : OL – OM à 20h45, je te rappelle à 20h30. Real Madrid – Osasuna à 21h en même temps, il faudra choisir, priorité Olympico.\nOM : nul 1-1 contre le Celta jeudi en Ligue Europa. Gouiri joueur UNFP du mois de novembre.\n\n💶 ÉCONOMIE\nFrance : croissance revue à la baisse, 0,2 % en 2026 et 0,5 % en 2027, récession technique. Objectif déficit 5 % du PIB en 2027 maintenu, 3 à 4 milliards d'euros supplémentaires à trouver. Budget 2027 : 49.3 engagé vendredi sur les recettes, motions de censure examinées lundi.\n\n🎓 ÉCOLE / PRONOTE\nMoyenne générale connue : 14,77/20. Semaine prochaine en stage, vacances de Noël ensuite. Rapport Pronote complet lundi matin.\n\n📧 GMAIL\nAucune réponse de stage ni document d'examen nouveau. Résumé Gmail ce soir vers 17h46.\n\n🤖 TON BOT\n{+} shield est en ligne 24h/24 sur Bot-Hosting gratuit. Commandes : +aide, +encyclopedie, +ping, +wiki, +serveur, modération +clear +kick +ban +timeout. Renouvellement gratuit tous les 4 jours, je m'en occupe tous les 3 jours.\n\n◈ Note d'aerion : week-end chargé, garde ton énergie pour OL – OM demain soir. Bon samedi, Monsieur.");
  } catch (e) { console.error(e); }
});

const HELP = [
  '**🛡️ {+} shield — commandes**',
  '`+aide` — cette aide', '`+ping` — latence du bot',
  '`+serveur` — infos du serveur', '`+userinfo [@membre]` — infos membre',
  '`+avatar [@membre]` — photo de profil',
  '`+pileouface` · `+dé` · `+dire <texte>` · `+wiki`',
  '**Modération** (permission requise)',
  '`+clear <1-100>` — supprime des messages',
  '`+kick @membre [raison]` · `+ban @membre [raison]`',
  '`+timeout @membre <minutes> [raison]` — mute temporaire',
].join('\n');

function needPerm(member, perm, msg) {
  if (member && member.permissions.has(perm)) return true;
  msg.reply('⛔ Tu n\'as pas la permission pour cette commande.');
  return false;
}

client.on('messageCreate', async (msg) => {
  if (msg.author.bot) return;
  if (msg.author.id !== OWNER_ID) {
    // Regle de l'utilisateur : ne jamais repondre aux autres,
    // transmettre leur message a Architect en DM.
    try {
      const owner = await client.users.fetch(OWNER_ID);
      await owner.send('◈ Message recu pour {+} shield de ' + msg.author.tag + ' : « ' + msg.content.slice(0, 800) + ' » — je ne lui ai pas repondu.');
    } catch (e) { console.error(e); }
    return;
  }
  if (!msg.content.startsWith(PREFIX)) return;
  const parts = msg.content.slice(PREFIX.length).trim().split(/\s+/);
  const cmd = (parts.shift() || '').toLowerCase();
  const arg = parts.join(' ');
  try {
    if (cmd === 'aide' || cmd === 'help') return msg.channel.send(HELP);
    if (cmd === 'encyclopedie' || cmd === 'encyclopédie' || cmd === 'commandes') return msg.channel.send(ENCYCLOPEDIE);
    if (cmd === 'ping') return msg.reply(`🏓 Pong ! ${client.ws.ping} ms`);
    if (cmd === 'wiki') return msg.reply('🌟 Wiki Genshin : http://genshin-wiki.atwebpages.com/');
    if (cmd === 'pileouface') return msg.reply('🪙 ' + (Math.random() < 0.5 ? 'Pile !' : 'Face !'));
    if (cmd === 'dé' || cmd === 'de') return msg.reply(`🎲 **${1 + Math.floor(Math.random() * 6)}**`);
    if (cmd === 'dire') return msg.channel.send(arg ? arg.slice(0, 500) : 'Usage : `+dire bonjour`');
    if (cmd === 'serveur') {
      if (!msg.guild) return msg.reply('Commande serveur uniquement.');
      const g = msg.guild;
      return msg.channel.send(new EmbedBuilder().setTitle(g.name).setColor(0x5865f2)
        .addFields(
          { name: 'Membres', value: String(g.memberCount), inline: true },
          { name: 'Salons', value: String(g.channels.cache.size), inline: true },
          { name: 'Créé le', value: g.createdAt.toLocaleDateString('fr-FR'), inline: true })
        .setThumbnail(g.iconURL() || undefined));
    }
    if (cmd === 'userinfo' || cmd === 'avatar') {
      const user = msg.mentions.users.first() || msg.author;
      if (cmd === 'avatar') return msg.reply(user.displayAvatarURL({ size: 512 }));
      return msg.channel.send(new EmbedBuilder().setTitle(user.tag).setColor(0x5865f2)
        .setThumbnail(user.displayAvatarURL())
        .addFields(
          { name: 'ID', value: user.id, inline: true },
          { name: 'Compte créé le', value: user.createdAt.toLocaleDateString('fr-FR'), inline: true }));
    }
    if (cmd === 'clear') {
      if (!msg.guild || !needPerm(msg.member, PermissionsBitField.Flags.ManageMessages, msg)) return;
      const n = Math.min(100, Math.max(1, parseInt(parts[0], 10) || 0));
      if (!n) return msg.reply('Usage : `+clear 10`');
      const deleted = await msg.channel.bulkDelete(n, true);
      const m = await msg.channel.send(`🧹 ${deleted.size} message(s) supprimé(s).`);
      setTimeout(() => m.delete().catch(() => {}), 4000);
      return;
    }
    if (cmd === 'kick' || cmd === 'ban' || cmd === 'timeout') {
      if (!msg.guild) return msg.reply('Commande serveur uniquement.');
      const perm = cmd === 'kick' ? PermissionsBitField.Flags.KickMembers
        : cmd === 'ban' ? PermissionsBitField.Flags.BanMembers
        : PermissionsBitField.Flags.ModerateMembers;
      if (!needPerm(msg.member, perm, msg)) return;
      const target = msg.mentions.members.first();
      if (!target) return msg.reply(`Usage : \`+${cmd} @membre\``);
      if (!target.moderatable && cmd === 'timeout') return msg.reply('⛔ Je ne peux pas timeout ce membre (rôle trop haut ?).');
      if (cmd === 'kick' && !target.kickable) return msg.reply('⛔ Je ne peux pas expulser ce membre.');
      if (cmd === 'ban' && !target.bannable) return msg.reply('⛔ Je ne peux pas bannir ce membre.');
      const reason = parts.slice(1).join(' ') || 'Aucune raison';
      if (cmd === 'kick') { await target.kick(reason); return msg.reply(`👢 ${target.user.tag} expulsé. Raison : ${reason}`); }
      if (cmd === 'ban') { await target.ban({ reason }); return msg.reply(`🔨 ${target.user.tag} banni. Raison : ${reason}`); }
      const minutes = Math.min(40320, Math.max(1, parseInt(parts[1], 10) || 0));
      if (!minutes) return msg.reply('Usage : `+timeout @membre 10 raison`');
      await target.timeout(minutes * 60 * 1000, reason);
      return msg.reply(`🔇 ${target.user.tag} timeout ${minutes} min. Raison : ${reason}`);
    }
  } catch (e) {
    console.error(e);
    msg.reply('⚠️ Erreur : ' + e.message).catch(() => {});
  }
});

if (!process.env.DISCORD_TOKEN) {
  console.error('DISCORD_TOKEN manquant : définis-le dans Render > Environment.');
  process.exit(1);
}
client.login(process.env.DISCORD_TOKEN);
