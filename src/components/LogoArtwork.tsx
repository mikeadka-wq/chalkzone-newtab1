import type { CustomDoodleInfo } from '../data/logos';

interface LogoArtworkProps {
  logoId: string;
  className?: string;
}

export function LogoArtwork({ logoId, className = 'w-20 h-20' }: LogoArtworkProps) {
  switch (logoId) {
    case 'chevron':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Chevron">
          <rect x="10" y="10" width="80" height="80" rx="18" fill="#101a24" stroke="#FFF8EB" strokeWidth="3.2" />
          <polygon points="20,25 50,40 80,25 80,44 50,59 20,44" fill="#0066B2" />
          <polygon points="20,25 50,40 50,59 20,44" fill="#0089D0" />
          <polygon points="20,47 50,62 80,47 80,66 50,81 20,66" fill="#E31837" />
          <polygon points="50,62 80,47 80,66 50,81" fill="#B8122B" />
        </svg>
      );

    case 'chrome':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Google Chrome">
          <circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M50 12A38 38 0 0 1 83 31H50a19 19 0 0 0-16.5 9.5L17 12.5A38 38 0 0 1 50 12z" fill="#EA4335" />
          <path d="M83 31A38 38 0 0 1 50 88l16.5-28.5A19 19 0 0 0 50 31z" fill="#FBBC05" />
          <path d="M50 88A38 38 0 0 1 17 31l16.5 28.5A19 19 0 0 0 66.5 59.5z" fill="#34A853" />
          <circle cx="50" cy="50" r="19" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="14.5" fill="#4285F4" />
        </svg>
      );

    case 'gmail':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Gmail">
          <rect x="10" y="18" width="80" height="64" rx="12" fill="#FFFFFF" stroke="#FFF8EB" strokeWidth="3" />
          <path d="M14 78V32l14 10v36H14z" fill="#4285F4" />
          <path d="M86 78V32L72 42v36h14z" fill="#34A853" />
          <path d="M28 42V26l22 17 22-17v16L50 59 28 42z" fill="#EA4335" />
          <path d="M14 32c0-7 8-11 14-6v16L14 32z" fill="#C5221F" />
          <path d="M86 32c0-7-8-11-14-6v16l14-10z" fill="#FBBC04" />
        </svg>
      );

    case 'drive':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Google Drive">
          <circle cx="50" cy="50" r="40" fill="#182026" stroke="#FFF8EB" strokeWidth="3.2" />
          <polygon points="39,24 61,24 81,58 59,58" fill="#FBBC04" />
          <polygon points="19,58 39,24 50,43 30,77" fill="#34A853" />
          <polygon points="30,77 41,58 81,58 70,77" fill="#4285F4" />
        </svg>
      );

    case 'youtube':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo YouTube">
          <rect x="8" y="21" width="84" height="58" rx="16" fill="#FF1E1E" stroke="#FFF8EB" strokeWidth="3.5" />
          <polygon points="41,37 41,63 67,50" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Facebook">
          <circle cx="50" cy="50" r="40" fill="#1877F2" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M55.5 89V56h11l1.8-13h-12.8v-8.2c0-3.8 1.2-6.4 6.6-6.4h6.8V16.8c-1.2-.2-5.3-.5-10-.5-10 0-16.8 6.1-16.8 17.3V43H30.5v13h11.6v33h13.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Instagram">
          <defs>
            <linearGradient id="igGradChalk" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FCAF45" />
              <stop offset="40%" stopColor="#E1306C" />
              <stop offset="78%" stopColor="#C13584" />
              <stop offset="100%" stopColor="#5851DB" />
            </linearGradient>
          </defs>
          <rect x="12" y="12" width="76" height="76" rx="22" fill="url(#igGradChalk)" stroke="#FFF8EB" strokeWidth="3.5" />
          <circle cx="50" cy="50" r="18" fill="none" stroke="#FFFFFF" strokeWidth="7" />
          <circle cx="71" cy="29" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo TikTok">
          <rect x="12" y="12" width="76" height="76" rx="20" fill="#101315" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M55 24v37a12 12 0 1 1-9-11.6"
            fill="none"
            stroke="#25F4EE"
            strokeWidth="9"
            strokeLinecap="round"
            transform="translate(-3, -2)"
          />
          <path
            d="M55 24c1 9 7 15 17 16"
            fill="none"
            stroke="#25F4EE"
            strokeWidth="9"
            strokeLinecap="round"
            transform="translate(-3, -2)"
          />
          <path
            d="M55 24v37a12 12 0 1 1-9-11.6"
            fill="none"
            stroke="#FE2C55"
            strokeWidth="9"
            strokeLinecap="round"
            transform="translate(3, 2)"
          />
          <path
            d="M55 24c1 9 7 15 17 16"
            fill="none"
            stroke="#FE2C55"
            strokeWidth="9"
            strokeLinecap="round"
            transform="translate(3, 2)"
          />
          <path
            d="M55 24v37a12 12 0 1 1-9-11.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M55 24c1 9 7 15 17 16"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo WhatsApp">
          <path
            d="M50 14c-19.9 0-36 15.6-36 34.8 0 6.8 2 13.1 5.5 18.5L14 86l19.8-5.2c4.9 2.7 10.4 4.2 16.2 4.2 19.9 0 36-15.6 36-34.8S69.9 14 50 14z"
            fill="#25D366"
            stroke="#FFF8EB"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M38 35c-1.5 0-3.5 1.8-3.8 4.4-.4 3.5 1.8 9.2 7.5 14.9 5.7 5.7 11.4 7.9 14.9 7.5 2.6-.3 4.4-2.3 4.4-3.8 0-1.1-.6-1.8-2.2-2.6l-5.6-2.8c-1.3-.7-2.2-.5-3.1.5l-1.9 2.1c-2.5-1.1-5.4-3.3-7.5-5.4-2.1-2.1-4.3-5-5.4-7.5l2.1-1.9c1-.9 1.2-1.8.5-3.1L40.6 37.2c-.8-1.6-1.5-2.2-2.6-2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'x':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo X">
          <rect x="12" y="12" width="76" height="76" rx="18" fill="#111315" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M27 25h12l15 20.5L70 25h8L57.5 49.5 79 77H67L50.5 55 33 77h-8l22-26.5L27 25z" fill="#FFFFFF" />
        </svg>
      );

    case 'telegram':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Telegram">
          <circle cx="50" cy="50" r="40" fill="#29B6F6" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M72 31L23 50c-3 1.2-2.9 3-.5 3.8l12.5 3.9 29-18.3c1.4-.9 2.6-.4 1.6.5L42.2 61.1l-.9 12.6c1.3 0 1.9-.6 2.6-1.3l6.2-6 12.9 9.5c2.4 1.3 4.1.6 4.7-2.2l8.5-40c.9-3.4-1.3-4.9-4.2-2.7z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'discord':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Discord">
          <rect x="12" y="12" width="76" height="76" rx="22" fill="#5865F2" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M68 35c-5-2.3-10.3-3.7-15.6-4-.7 1.3-1.4 2.7-2 4-5.4-.8-10.8-.8-16.2 0-.6-1.3-1.3-2.7-2-4-5.3.3-10.6 1.7-15.6 4-9.8 14.5-12.5 28.6-11 42.5 6.4 4.8 13.4 7.7 20.8 9.2 1.7-2.3 3.2-4.8 4.4-7.4-2.4-.9-4.7-2-6.9-3.3.6-.4 1.1-.9 1.6-1.3 13 6 27 6 39.8 0 .5.4 1.1.9 1.6 1.3-2.2 1.3-4.5 2.4-6.9 3.3 1.2 2.6 2.7 5.1 4.4 7.4 7.4-1.5 14.4-4.4 20.8-9.2 1.7-16.2-2.9-30.2-11.2-42.5z"
            transform="translate(8, -8) scale(0.84)"
            fill="#FFFFFF"
          />
          <circle cx="40" cy="52" r="5.5" fill="#5865F2" />
          <circle cx="60" cy="52" r="5.5" fill="#5865F2" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo GitHub">
          <circle cx="50" cy="50" r="40" fill="#1E2429" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M50 22c-15.5 0-28 12.5-28 28 0 12.4 8 22.9 19.2 26.6 1.4.3 1.9-.6 1.9-1.3v-4.7c-7.8 1.7-9.4-3.7-9.4-3.7-1.3-3.2-3.1-4.1-3.1-4.1-2.5-1.7.2-1.7.2-1.7 2.8.2 4.3 2.9 4.3 2.9 2.5 4.2 6.5 3 8.1 2.3.3-1.8 1-3 1.8-3.7-6.2-.7-12.7-3.1-12.7-13.8 0-3 1.1-5.5 2.9-7.5-.3-.7-1.3-3.6.3-7.4 0 0 2.3-.7 7.7 2.9 2.2-.6 4.6-.9 7-.9s4.8.3 7 .9c5.3-3.6 7.7-2.9 7.7-2.9 1.5 3.8.6 6.7.3 7.4 1.8 2 2.9 4.4 2.9 7.5 0 10.7-6.5 13.1-12.8 13.8 1 .9 1.9 2.6 1.9 5.2v7.7c0 .8.5 1.6 1.9 1.3C70 72.9 78 62.4 78 50c0-15.5-12.5-28-28-28z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'spotify':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Spotify">
          <circle cx="50" cy="50" r="40" fill="#1DB954" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M29 38c14-4 30-3 43 4" fill="none" stroke="#111512" strokeWidth="7" strokeLinecap="round" />
          <path d="M32 51c12-3 25-2 36 4" fill="none" stroke="#111512" strokeWidth="6" strokeLinecap="round" />
          <path d="M35 63c10-2 21-1 29 3.5" fill="none" stroke="#111512" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'netflix':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Netflix">
          <rect x="12" y="12" width="76" height="76" rx="18" fill="#111111" stroke="#FFF8EB" strokeWidth="3.5" />
          <rect x="30" y="22" width="13" height="56" fill="#B20710" />
          <rect x="57" y="22" width="13" height="56" fill="#B20710" />
          <polygon points="30,22 43,22 70,78 57,78" fill="#E50914" />
        </svg>
      );

    case 'google':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Google">
          <circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M50 22c7.5 0 14.3 2.8 19.3 7.4l-8.2 8.2C58.1 35 54.3 33.5 50 33.5c-9 0-16.5 7.3-16.5 16.5S41 66.5 50 66.5c8.1 0 14-4.6 15.6-11H50V44.8h27.3c.4 2.1.6 4 .6 6.2 0 16.2-11.2 27.5-27.9 27.5-15.7 0-28.5-12.8-28.5-28.5S34.3 22 50 22z" fill="#4285F4" />
          <path d="M27.3 37.8l9.8 7.2c2.3-6.8 8.7-11.5 12.9-11.5 4.3 0 8.1 1.5 11.1 4.1l8.2-8.2C64.3 24.8 57.5 22 50 22c-11.1 0-20.7 6.3-25.3 15.8h2.6z" fill="#EA4335" />
          <path d="M50 78.5c7.9 0 14.7-2.6 19.6-7.2l-9.2-7.5c-2.6 1.8-6 2.7-10.4 2.7-7.9 0-14.5-5.3-16.9-12.5l-9.8 7.6c4.7 9.6 14.9 16.9 26.7 16.9z" fill="#34A853" />
          <path d="M23.3 61.6l9.8-7.6c-.6-1.8-.9-3.7-.9-5.7s.3-3.9.9-5.7l-9.8-7.6c-2 4.1-3.1 8.6-3.1 13.3 0 4.8 1.1 9.3 3.1 13.3z" fill="#FBBC05" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo LinkedIn">
          <rect x="12" y="12" width="76" height="76" rx="16" fill="#0A66C2" stroke="#FFF8EB" strokeWidth="3.5" />
          <circle cx="34" cy="34" r="6" fill="#FFFFFF" />
          <rect x="28" y="44" width="12" height="30" rx="2" fill="#FFFFFF" />
          <path d="M47 44h11v4.5c2-3 5.5-5.5 10.5-5.5 7.5 0 12.5 5 12.5 14v17H69V59c0-4.2-2-6.5-5.5-6.5S58 55 58 59v15H47V44z" fill="#FFFFFF" />
        </svg>
      );

    case 'reddit':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Reddit">
          <circle cx="50" cy="50" r="40" fill="#FF4500" stroke="#FFF8EB" strokeWidth="3.5" />
          <circle cx="50" cy="55" r="20" fill="#FFFFFF" />
          <circle cx="30" cy="48" r="6" fill="#FFFFFF" />
          <circle cx="70" cy="48" r="6" fill="#FFFFFF" />
          <path d="M50 35l4-13 11 2.5" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="67" cy="25" r="4.5" fill="#FFFFFF" />
          <circle cx="42" cy="53" r="3.6" fill="#FF4500" />
          <circle cx="58" cy="53" r="3.6" fill="#FF4500" />
          <path d="M41 64c4 4 14 4 18 0" fill="none" stroke="#FF4500" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'snapchat':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Snapchat">
          <rect x="12" y="12" width="76" height="76" rx="20" fill="#FFFC00" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M50 24c10 0 17 7.5 17 17.5v8.5c2 1.2 4.5 1.5 6 2 1.5.6 1 3-1 3.7-2.8 1-5 1.6-6.2 3.2 2.4 5.2 6.8 9.2 11.4 10.7 1.3.4 1 2.5-.5 3-4.2 1.4-8.2 1.2-11.2 3.5-2.6 2-5.4 4.3-9 4.3-3.4 0-5.4-1.2-6.5-1.2s-3.1 1.2-6.5 1.2c-3.6 0-6.4-2.3-9-4.3-3-2.3-7-2.1-11.2-3.5-1.5-.5-1.8-2.6-.5-3 4.6-1.5 9-5.5 11.4-10.7-1.2-1.6-3.4-2.2-6.2-3.2-2-.7-2.5-3.1-1-3.7 1.5-.5 4-.8 6-2v-8.5C33 31.5 40 24 50 24z"
            fill="#FFFFFF"
            stroke="#161616"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pinterest':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Pinterest">
          <circle cx="50" cy="50" r="40" fill="#E60023" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M50 22c-16.5 0-25 11-25 22.8 0 5.6 3.1 12.6 8 14.8.7.3 1.1.2 1.3-.5l1.2-4.8c.2-.6.1-1-.4-1.5-1.6-1.9-2.9-5.2-2.9-8.3 0-8 6.1-15.8 16.5-15.8 9 0 15.2 6.1 15.2 14.8 0 9.9-5 16.8-11.5 16.8-3.6 0-6.3-2.9-5.4-6.5 1-4.3 3-9 3-12.1 0-2.8-1.5-5.1-4.6-5.1-3.7 0-6.6 3.8-6.6 8.8 0 3.2 1.1 5.4 1.1 5.4l-4.4 18.4c-1.3 5.5-.2 12.2-.1 12.8.1.4.5.5.8.2.3-.4 4.5-6.6 5.9-11.4l2.2-8.4c1.2 2.2 4.6 4.1 8.2 4.1 10.8 0 18.6-9.8 18.6-22.2C73 31.6 64 22 50 22z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'twitch':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Twitch">
          <path d="M23 18h56v42L64 75H51l-9 9v-9H23V18z" fill="#9146FF" stroke="#FFF8EB" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M31 26h40v30l-9 9H46l-7 7v-7h-8V26z" fill="#FFFFFF" />
          <rect x="44" y="34" width="6.5" height="17" rx="1.5" fill="#9146FF" />
          <rect x="58" y="34" width="6.5" height="17" rx="1.5" fill="#9146FF" />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Apple">
          <circle cx="50" cy="50" r="40" fill="#1C2023" stroke="#FFF8EB" strokeWidth="3.5" />
          <path
            d="M60.5 29c-2 2.4-5.2 4.2-8.4 3.9-.4-3.2 1.2-6.6 3.1-8.8 2.1-2.4 5.5-4.1 8.4-4.2.3 3.3-.9 6.6-3.1 9.1zm3.1 4.6c-4.7-.3-8.7 2.7-10.9 2.7-2.2 0-5.7-2.5-9.4-2.5-4.8.1-9.3 2.8-11.8 7.2-5 8.7-1.3 21.5 3.6 28.6 2.4 3.5 5.2 7.3 9 7.2 3.6-.1 5-2.3 9.3-2.3s5.6 2.3 9.4 2.2c3.9-.1 6.4-3.5 8.8-7 2.7-4 3.9-7.9 3.9-8.1-.1 0-7.6-2.9-7.7-11.6-.1-7.2 5.9-10.7 6.2-10.9-3.4-5-8.6-5.5-10.4-5.5z"
            fill="#F5F2EA"
          />
        </svg>
      );

    case 'android':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Android">
          <circle cx="50" cy="50" r="40" fill="#172A21" stroke="#3DDC84" strokeWidth="3.5" />
          <line x1="36" y1="30" x2="41" y2="39" stroke="#3DDC84" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="64" y1="30" x2="59" y2="39" stroke="#3DDC84" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M26 64c0-14 10.7-25 24-25s24 11 24 25H26z" fill="#3DDC84" />
          <circle cx="40" cy="53" r="3.6" fill="#172A21" />
          <circle cx="60" cy="53" r="3.6" fill="#172A21" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Figma">
          <rect x="12" y="12" width="76" height="76" rx="20" fill="#1E1E1E" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M39 22h11v19H39a9.5 9.5 0 0 1 0-19z" fill="#F24E1E" />
          <path d="M50 22h11a9.5 9.5 0 0 1 0 19H50V22z" fill="#FF7262" />
          <path d="M39 41h11v19H39a9.5 9.5 0 0 1 0-19z" fill="#A259FF" />
          <circle cx="59.5" cy="50.5" r="9.5" fill="#1ABCFE" />
          <path d="M39 60h11v9.5a9.5 9.5 0 1 1-11-9.5z" fill="#0ACF83" />
        </svg>
      );

    case 'steam':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Steam">
          <circle cx="50" cy="50" r="40" fill="#1B2838" stroke="#66C0F4" strokeWidth="3.5" />
          <circle cx="60" cy="40" r="14" fill="none" stroke="#FFFFFF" strokeWidth="5.5" />
          <circle cx="60" cy="40" r="6" fill="#FFFFFF" />
          <line x1="20" y1="62" x2="50" y2="48" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
          <circle cx="38" cy="61" r="10" fill="#1B2838" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="38" cy="61" r="4.2" fill="#FFFFFF" />
        </svg>
      );

    case 'minecraft':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Minecraft">
          <rect x="14" y="14" width="72" height="72" rx="10" fill="#6D4C30" stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M14 14h72v24H74v8H62v-8H48v10H36V38H24v6H14V14z" fill="#62B346" />
          <rect x="26" y="54" width="10" height="10" fill="#51351F" />
          <rect x="64" y="60" width="10" height="10" fill="#51351F" />
          <rect x="44" y="66" width="12" height="10" fill="#825E40" />
          <rect x="30" y="20" width="10" height="8" fill="#77C95B" />
          <rect x="62" y="22" width="12" height="8" fill="#519938" />
        </svg>
      );

    case 'mobilelegends':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Mobile Legends">
          <path d="M50 12L80 25v26c0 19-13 30-30 37C33 81 20 70 20 51V25l30-13z" fill="#1E2C47" stroke="#F5B942" strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="50,24 62,48 50,74 38,48" fill="#F5B942" />
          <polygon points="50,29 56,48 50,67 44,48" fill="#FFF3C4" />
          <path d="M30 34l20 14 20-14" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'freefire':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Logo Free Fire">
          <rect x="14" y="14" width="72" height="72" rx="18" fill="#1B1411" stroke="#FF7B00" strokeWidth="3.5" />
          <path
            d="M52 19c2 10 13 17 13 31 0 11-7 21-15 27 2-5 1-10-3-14-3-3-7-5-7-11 0-5 3-10 7-14-1 5 2 8 5 9-1-6 0-17 0-28z"
            fill="#FF7B00"
          />
          <path
            d="M44 37c-6 6-10 13-10 21 0 10 7 18 16 19-4-4-6-9-6-15 0-8 4-14 0-25z"
            fill="#FFD166"
          />
          <polygon points="46,56 54,56 50,73" fill="#FFF3C4" />
        </svg>
      );

    default:
      return null;
  }
}

interface CustomDoodleIconProps {
  icon: CustomDoodleInfo['icon'];
  color: string;
  className?: string;
}

export function CustomDoodleIcon({ icon, color, className = 'w-14 h-14' }: CustomDoodleIconProps) {
  switch (icon) {
    case 'heart':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path
            d="M40 67S14 50 14 31c0-9 7-15 15-15 5 0 9 3 11 7 2-4 6-7 11-7 8 0 15 6 15 15 0 19-26 36-26 36z"
            fill={color}
            stroke="#FFF8EB"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon
            points="40,11 48.5,30 69,32 53.5,45.5 58,66 40,55.5 22,66 26.5,45.5 11,32 31.5,30"
            fill={color}
            stroke="#FFF8EB"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M29 14c-3 5 3 8 0 13M41 12c-3 5 3 8 0 13M53 14c-3 5 3 8 0 13" fill="none" stroke="#FFF8EB" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M20 34h34v18a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14V34z" fill={color} stroke="#FFF8EB" strokeWidth="3.5" />
          <path d="M54 38h6a7 7 0 0 1 0 14h-6" fill="none" stroke="#FFF8EB" strokeWidth="3.5" />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M32 56V23l30-6v33" fill="none" stroke="#FFF8EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="57" r="8" fill={color} stroke="#FFF8EB" strokeWidth="3" />
          <circle cx="55" cy="51" r="8" fill={color} stroke="#FFF8EB" strokeWidth="3" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M40 12c11 10 15 24 15 39H25c0-15 4-29 15-39z" fill={color} stroke="#FFF8EB" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="40" cy="36" r="6" fill="#121716" stroke="#FFF8EB" strokeWidth="3" />
          <path d="M25 46l-10 10 12 2M55 46l10 10-12 2" fill="#FB7185" stroke="#FFF8EB" strokeWidth="3" strokeLinejoin="round" />
          <path d="M33 55l7 15 7-15" fill="#FDE047" stroke="#FFF8EB" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M14 57l6-30 16 14 4-20 4 20 16-14 6 30H14z" fill={color} stroke="#FFF8EB" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="14" y="57" width="52" height="8" rx="3" fill={color} stroke="#FFF8EB" strokeWidth="3" />
        </svg>
      );
    case 'fire':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M41 12c4 13 18 18 18 33a19 19 0 0 1-38 0c0-9 5-15 11-20-1 6 3 9 6 10-2-7 0-16 3-23z" fill={color} stroke="#FFF8EB" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M40 42c3 5 8 8 8 14a8 8 0 0 1-16 0c0-5 4-9 8-14z" fill="#FEF08A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M40 12l6 20 20 6-20 6-6 20-6-20-20-6 20-6 6-20z" fill={color} stroke="#FFF8EB" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="62" cy="22" r="4" fill="#FDE047" />
          <circle cx="19" cy="60" r="3.5" fill="#F5F2EA" />
        </svg>
      );
  }
}
