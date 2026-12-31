export type LogoCategory = 'sosmed' | 'streaming' | 'developer' | 'game';

export type CharacterMood = 'excited' | 'proud' | 'cool' | 'cheer' | 'wave';

export interface LogoEntry {
  id: string;
  name: string;
  shortcut: string;
  aliases: string[];
  category: LogoCategory;
  accentColor: string;
  glowColor: string;
  tagline: string;
  mood: CharacterMood;
  url?: string;
}

export const LOGO_CATALOG: LogoEntry[] = [
  {
    id: 'google',
    name: 'Google',
    shortcut: 'gg',
    aliases: ['gg', 'google', 'cari', 'search'],
    category: 'developer',
    accentColor: '#4285f4',
    glowColor: 'rgba(66, 133, 244, 0.52)',
    tagline: 'Ketemu! Huruf G warna-warni Google diangkat tinggi.',
    mood: 'proud',
    url: 'https://www.google.com',
  },
  {
    id: 'chevron',
    name: 'Chevron',
    shortcut: 'cv',
    aliases: ['cv', 'chevron', 'panah', 'vshape'],
    category: 'developer',
    accentColor: '#0066b2',
    glowColor: 'rgba(0, 102, 178, 0.55)',
    tagline: 'Siap meluncur! Simbol chevron biru dan merah menyala.',
    mood: 'proud',
    url: 'https://www.chevron.com',
  },
  {
    id: 'chrome',
    name: 'Chrome',
    shortcut: 'cr',
    aliases: ['cr', 'chrome', 'browser', 'google chrome'],
    category: 'developer',
    accentColor: '#34a853',
    glowColor: 'rgba(66, 133, 244, 0.52)',
    tagline: 'Siap menjelajah! Roda warna Google Chrome berputar seru.',
    mood: 'excited',
    url: 'https://www.google.com/chrome/',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    shortcut: 'gm',
    aliases: ['gm', 'gmail', 'email', 'mail'],
    category: 'sosmed',
    accentColor: '#ea4335',
    glowColor: 'rgba(234, 67, 53, 0.52)',
    tagline: 'Surat masuk! Amplop M warna-warni Gmail siap dibuka.',
    mood: 'wave',
    url: 'https://mail.google.com',
  },
  {
    id: 'drive',
    name: 'Google Drive',
    shortcut: 'gd',
    aliases: ['gd', 'drive', 'gdrive', 'google drive'],
    category: 'developer',
    accentColor: '#fbbc04',
    glowColor: 'rgba(251, 188, 4, 0.5)',
    tagline: 'Semua file aman! Segitiga Google Drive terangkat rapi.',
    mood: 'proud',
    url: 'https://drive.google.com',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    shortcut: 'yt',
    aliases: ['yt', 'youtube', 'ytb', 'youtbe', 'video'],
    category: 'streaming',
    accentColor: '#ff2b2b',
    glowColor: 'rgba(255, 43, 43, 0.5)',
    tagline: 'Siap tayang! Karakter membawakan tombol Play YouTube.',
    mood: 'excited',
    url: 'https://www.youtube.com',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    shortcut: 'fb',
    aliases: ['fb', 'facebook', 'meta'],
    category: 'sosmed',
    accentColor: '#1877f2',
    glowColor: 'rgba(24, 119, 242, 0.52)',
    tagline: 'Kabar baik! Karakter mengangkat logo biru Facebook.',
    mood: 'wave',
    url: 'https://www.facebook.com',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    shortcut: 'ig',
    aliases: ['ig', 'insta', 'instagram', 'reels'],
    category: 'sosmed',
    accentColor: '#e1306c',
    glowColor: 'rgba(225, 48, 108, 0.52)',
    tagline: 'Cekrek! Lensa kamera Instagram menyala dengan kapur.',
    mood: 'cool',
    url: 'https://www.instagram.com',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    shortcut: 'tt',
    aliases: ['tt', 'tiktok', 'tik tok', 'fyp'],
    category: 'sosmed',
    accentColor: '#25f4ee',
    glowColor: 'rgba(37, 244, 238, 0.52)',
    tagline: 'Waktunya berjoget! Notasi musik TikTok berkilau neon.',
    mood: 'cheer',
    url: 'https://www.tiktok.com',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    shortcut: 'wa',
    aliases: ['wa', 'whatsapp', 'chat', 'wasap'],
    category: 'sosmed',
    accentColor: '#25d366',
    glowColor: 'rgba(37, 211, 102, 0.5)',
    tagline: 'Pesan masuk! Balon obrolan WhatsApp siap dikirim.',
    mood: 'wave',
    url: 'https://web.whatsapp.com',
  },
  {
    id: 'x',
    name: 'X / Twitter',
    shortcut: 'x',
    aliases: ['x', 'tw', 'twitter', 'tweet'],
    category: 'sosmed',
    accentColor: '#e7e9ea',
    glowColor: 'rgba(231, 233, 234, 0.45)',
    tagline: 'Trending topik! Karakter memegang tanda X ikonik.',
    mood: 'cool',
    url: 'https://x.com',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    shortcut: 'tg',
    aliases: ['tg', 'tele', 'telegram'],
    category: 'sosmed',
    accentColor: '#29b6f6',
    glowColor: 'rgba(41, 182, 246, 0.55)',
    tagline: 'Wuss! Pesawat kertas Telegram melesat dari portal.',
    mood: 'excited',
    url: 'https://web.telegram.org',
  },
  {
    id: 'discord',
    name: 'Discord',
    shortcut: 'dc',
    aliases: ['dc', 'discord', 'mabar', 'voice'],
    category: 'sosmed',
    accentColor: '#5865f2',
    glowColor: 'rgba(88, 101, 242, 0.55)',
    tagline: 'Ayo masuk voice! Mascot Discord siap menemani.',
    mood: 'excited',
    url: 'https://discord.com',
  },
  {
    id: 'github',
    name: 'GitHub',
    shortcut: 'gh',
    aliases: ['gh', 'git', 'github', 'repo', 'code'],
    category: 'developer',
    accentColor: '#f5f2ea',
    glowColor: 'rgba(125, 211, 252, 0.48)',
    tagline: 'Kode siap push! Emblem Octocat muncul di papan tulis.',
    mood: 'proud',
    url: 'https://github.com',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    shortcut: 'sp',
    aliases: ['sp', 'spotify', 'musik', 'lagu'],
    category: 'streaming',
    accentColor: '#1db954',
    glowColor: 'rgba(29, 185, 84, 0.52)',
    tagline: 'Volume naik! Gelombang musik Spotify bergetar seru.',
    mood: 'cheer',
    url: 'https://open.spotify.com',
  },
  {
    id: 'netflix',
    name: 'Netflix',
    shortcut: 'nf',
    aliases: ['nf', 'netflix', 'film', 'movie'],
    category: 'streaming',
    accentColor: '#e50914',
    glowColor: 'rgba(229, 9, 20, 0.55)',
    tagline: 'Waktunya nonton! Huruf N merah Netflix bersinar terang.',
    mood: 'cool',
    url: 'https://www.netflix.com',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    shortcut: 'in',
    aliases: ['in', 'linkedin', 'kerja', 'karir'],
    category: 'sosmed',
    accentColor: '#0a66c2',
    glowColor: 'rgba(10, 102, 194, 0.52)',
    tagline: 'Koneksi baru! Karakter rapi memegang lencana LinkedIn.',
    mood: 'proud',
    url: 'https://www.linkedin.com',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    shortcut: 'rd',
    aliases: ['rd', 'reddit', 'forum'],
    category: 'sosmed',
    accentColor: '#ff4500',
    glowColor: 'rgba(255, 69, 0, 0.52)',
    tagline: 'Diskusi seru! Ikon antena oranye Reddit muncul.',
    mood: 'wave',
    url: 'https://www.reddit.com',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    shortcut: 'sc',
    aliases: ['sc', 'snap', 'snapchat'],
    category: 'sosmed',
    accentColor: '#fffc00',
    glowColor: 'rgba(255, 252, 0, 0.48)',
    tagline: 'Cing! Hantu kuning Snapchat melompat dari kapur.',
    mood: 'cheer',
    url: 'https://www.snapchat.com',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    shortcut: 'pt',
    aliases: ['pt', 'pin', 'pinterest'],
    category: 'sosmed',
    accentColor: '#e60023',
    glowColor: 'rgba(230, 0, 35, 0.52)',
    tagline: 'Inspirasi baru! Pin merah Pinterest terpajang rapi.',
    mood: 'proud',
    url: 'https://www.pinterest.com',
  },
  {
    id: 'twitch',
    name: 'Twitch',
    shortcut: 'twt',
    aliases: ['twt', 'twitch', 'stream', 'live'],
    category: 'streaming',
    accentColor: '#9146ff',
    glowColor: 'rgba(145, 70, 255, 0.54)',
    tagline: 'Live dimulai! Kotak ungu Twitch menyapa penonton.',
    mood: 'excited',
    url: 'https://www.twitch.tv',
  },
  {
    id: 'apple',
    name: 'Apple',
    shortcut: 'ap',
    aliases: ['ap', 'apple', 'iphone', 'mac', 'ios'],
    category: 'developer',
    accentColor: '#f5f2ea',
    glowColor: 'rgba(245, 242, 234, 0.46)',
    tagline: 'Elegan! Siluet apel klasik terukir dari kapur putih.',
    mood: 'cool',
    url: 'https://www.apple.com',
  },
  {
    id: 'android',
    name: 'Android',
    shortcut: 'an',
    aliases: ['an', 'android', 'apk', 'robot'],
    category: 'developer',
    accentColor: '#3ddc84',
    glowColor: 'rgba(61, 220, 132, 0.5)',
    tagline: 'Robot hijau Android ikut melambai dari portal.',
    mood: 'wave',
    url: 'https://www.android.com',
  },
  {
    id: 'figma',
    name: 'Figma',
    shortcut: 'fi',
    aliases: ['fi', 'figma', 'desain', 'ui'],
    category: 'developer',
    accentColor: '#f24e1e',
    glowColor: 'rgba(162, 89, 255, 0.5)',
    tagline: 'Mode desain! Blok warna Figma tersusun rapi.',
    mood: 'proud',
    url: 'https://www.figma.com',
  },
  {
    id: 'steam',
    name: 'Steam',
    shortcut: 'st',
    aliases: ['st', 'steam', 'pcgame'],
    category: 'game',
    accentColor: '#66c0f4',
    glowColor: 'rgba(102, 192, 244, 0.52)',
    tagline: 'Waktunya main! Roda mekanik Steam siap diputar.',
    mood: 'excited',
    url: 'https://store.steampowered.com',
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    shortcut: 'mc',
    aliases: ['mc', 'minecraft', 'block', 'creeper'],
    category: 'game',
    accentColor: '#62b346',
    glowColor: 'rgba(98, 179, 70, 0.5)',
    tagline: 'Ayo merakit! Blok rumput Minecraft digambar kapur.',
    mood: 'cheer',
    url: 'https://www.minecraft.net',
  },
  {
    id: 'mobilelegends',
    name: 'Mobile Legends',
    shortcut: 'ml',
    aliases: ['ml', 'mlbb', 'mobile legends', 'moba'],
    category: 'game',
    accentColor: '#f5b942',
    glowColor: 'rgba(245, 185, 66, 0.52)',
    tagline: 'Savage! Perisai emas dan pedang terangkat gagah.',
    mood: 'excited',
    url: 'https://www.google.com/search?q=Mobile+Legends',
  },
  {
    id: 'freefire',
    name: 'Free Fire',
    shortcut: 'ff',
    aliases: ['ff', 'free fire', 'booyah'],
    category: 'game',
    accentColor: '#ff7b00',
    glowColor: 'rgba(255, 123, 0, 0.56)',
    tagline: 'Booyah! Kobaran api kapur menyala penuh semangat.',
    mood: 'excited',
    url: 'https://www.google.com/search?q=Free+Fire',
  },
];

export const QUICK_LOGO_IDS = ['google', 'chevron', 'youtube', 'facebook', 'instagram', 'tiktok', 'chrome', 'whatsapp'];

export const CATEGORY_LABELS: Record<LogoCategory, string> = {
  sosmed: 'Media Sosial',
  streaming: 'Hiburan & Musik',
  developer: 'Teknologi & Desain',
  game: 'Game Populer',
};

export interface CustomDoodleInfo {
  icon: 'heart' | 'star' | 'coffee' | 'music' | 'rocket' | 'crown' | 'fire' | 'magic';
  color: string;
  glow: string;
  label: string;
  tagline: string;
  mood: CharacterMood;
}

export function matchLogoFromText(raw: string): LogoEntry | null {
  const cleaned = raw.trim().toLowerCase().replace(/^[@#/]+/, '');
  if (!cleaned) return null;

  // 1. Exact alias match
  const exact = LOGO_CATALOG.find(
    (entry) =>
      entry.shortcut.toLowerCase() === cleaned ||
      entry.name.toLowerCase() === cleaned ||
      entry.aliases.some((alias) => alias.toLowerCase() === cleaned)
  );
  if (exact) return exact;

  // 2. Check last word or token (e.g. "halo yt" -> youtube)
  const words = cleaned.split(/\s+/).filter(Boolean);
  for (let i = words.length - 1; i >= 0; i--) {
    const token = words[i];
    const tokenMatch = LOGO_CATALOG.find(
      (entry) =>
        entry.shortcut.toLowerCase() === token ||
        entry.aliases.some((alias) => alias.toLowerCase() === token)
    );
    if (tokenMatch) return tokenMatch;
  }

  // 3. Multi-word alias inclusion
  const phraseMatch = LOGO_CATALOG.find((entry) =>
    entry.aliases.some((alias) => alias.length >= 4 && cleaned.includes(alias.toLowerCase()))
  );
  if (phraseMatch) return phraseMatch;

  return null;
}

export function inferCustomDoodle(raw: string): CustomDoodleInfo {
  const cleaned = raw.trim();
  const lower = cleaned.toLowerCase();

  if (/cinta|love|suka|sayang|hati|heart/.test(lower)) {
    return {
      icon: 'heart',
      color: '#fb7185',
      glow: 'rgba(251, 113, 133, 0.5)',
      label: cleaned || 'Cinta',
      tagline: 'Papan hati kapur ajaib muncul penuh hangat!',
      mood: 'cheer',
    };
  }
  if (/kopi|coffee|ngopi|teh|cafe/.test(lower)) {
    return {
      icon: 'coffee',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.48)',
      label: cleaned || 'Kopi',
      tagline: 'Aroma kapur hangat! Waktunya santai sebentar.',
      mood: 'cool',
    };
  }
  if (/bintang|star|juara|keren|hebat/.test(lower)) {
    return {
      icon: 'star',
      color: '#fde047',
      glow: 'rgba(253, 224, 71, 0.52)',
      label: cleaned || 'Bintang',
      tagline: 'Bersinar terang di seluruh papan tulis hitam!',
      mood: 'excited',
    };
  }
  if (/musik|music|lagu|nada|nyanyi|band/.test(lower)) {
    return {
      icon: 'music',
      color: '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.52)',
      label: cleaned || 'Musik',
      tagline: 'Melodi kapur mengalun ceria di studio.',
      mood: 'cheer',
    };
  }
  if (/roket|rocket|terbang|gas|maju|bulan/.test(lower)) {
    return {
      icon: 'rocket',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.55)',
      label: cleaned || 'Roket',
      tagline: 'Meluncur tinggi menembus portal ChalkZone!',
      mood: 'excited',
    };
  }
  if (/raja|ratu|king|queen|bos|mahkota|crown/.test(lower)) {
    return {
      icon: 'crown',
      color: '#fbbf24',
      glow: 'rgba(251, 191, 36, 0.55)',
      label: cleaned || 'Juara',
      tagline: 'Mahkota kapur emas terangkat dengan bangga.',
      mood: 'proud',
    };
  }
  if (/api|fire|panas|semangat|gaspol|bara/.test(lower)) {
    return {
      icon: 'fire',
      color: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.55)',
      label: cleaned || 'Semangat',
      tagline: 'Penuh energi! Api kapur menyala seru.',
      mood: 'excited',
    };
  }

  return {
    icon: 'magic',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.5)',
    label: cleaned || 'ChalkZone',
    tagline: cleaned
      ? `Karakter memegang papan kapur bertuliskan "${cleaned}".`
      : 'Ketik yt, fb, ig, tt, atau kata apapun untuk memanggil logo.',
    mood: 'wave',
  };
}
