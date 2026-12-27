export type TechIconKey =
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'tailwind'
  | 'nodejs'
  | 'python'
  | 'java'
  | 'c'
  | 'cpp'
  | 'mysql'
  | 'firebase'
  | 'supabase'
  | 'git'
  | 'github'
  | 'vercel'
  | 'vscode'
  | 'androidstudio'
  | 'photoshop'
  | 'canva'
  | 'capcut'
  | 'obs'
  | 'msword'
  | 'msexcel'
  | 'mspowerpoint'
  | 'database'
  | 'web'
  | 'vite'
  | 'mongodb'
  | 'nextjs';

const TECH_ICON_MAP: Array<[RegExp, TechIconKey]> = [
  [/^html5?$/i, 'html'],
  [/^css3?$/i, 'css'],
  [/^(javascript|js|ecmascript)$/i, 'javascript'],
  [/^(typescript|ts)$/i, 'typescript'],
  [/^(react|reactjs|react\.js)$/i, 'react'],
  [/^(tailwind|tailwindcss|tailwind css)$/i, 'tailwind'],
  [/^(node|nodejs|node\.js)$/i, 'nodejs'],
  [/^python$/i, 'python'],
  [/^java$/i, 'java'],
  [/^c$/i, 'c'],
  [/^(c\+\+|cpp)$/i, 'cpp'],
  [/^mysql$/i, 'mysql'],
  [/^firebase$/i, 'firebase'],
  [/^supabase$/i, 'supabase'],
  [/^git$/i, 'git'],
  [/^github$/i, 'github'],
  [/^vercel$/i, 'vercel'],
  [/^(vscode|vs code|visual studio code)$/i, 'vscode'],
  [/^android\s?studio$/i, 'androidstudio'],
  [/^(adobe\s?)?photoshop$/i, 'photoshop'],
  [/^canva$/i, 'canva'],
  [/^capcut$/i, 'capcut'],
  [/^obs(\s?studio)?$/i, 'obs'],
  [/^((microsoft|ms)\s?)?word$/i, 'msword'],
  [/^((microsoft|ms)\s?)?excel$/i, 'msexcel'],
  [/^((microsoft|ms)\s?)?powerpoint$/i, 'mspowerpoint'],
  [/^vite$/i, 'vite'],
  [/^(mongo|mongodb)$/i, 'mongodb'],
  [/^(next|nextjs|next\.js)$/i, 'nextjs'],
  [/^(sql|postgres|postgresql|database)$/i, 'database'],
];

/**
 * Resolves a real technology name string to its matching brand icon key.
 * Returns null if no exact brand icon matches so fake/generic icons are never shown.
 */
export function resolveTechIconKey(techName: string): TechIconKey | null {
  const normalized = techName.trim();
  for (const [pattern, key] of TECH_ICON_MAP) {
    if (pattern.test(normalized)) {
      return key;
    }
  }
  return null;
}

interface TechBrandIconProps {
  name: TechIconKey;
  className?: string;
}

/**
 * Official-style Simple Icons & Brand SVG marks.
 * Crisp 24x24 viewBox with consistent optical balance in both Light and Dark themes.
 */
export function TechBrandIcon({ name, className = 'w-6 h-6' }: TechBrandIconProps) {
  switch (name) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" fill="#E34F26" />
          <path d="M12 22.125l6.943-1.926L20.573 1.76H12v20.365z" fill="#EF652A" />
          <path
            d="M12 9.75H8.532l-.24-2.685H12V4.432H5.415l.063.704.645 7.246H12V9.75zm0 6.842l-.012.003-2.936-.793-.188-2.104H6.22l.369 4.139 5.399 1.498.012-.003v-2.74z"
            fill="#EBEBEB"
          />
          <path
            d="M11.991 9.75v2.632h3.226l-.304 3.404-2.922.79v2.74l5.403-1.498.04-.445.62-6.942.064-.681h-6.127zm0-5.318v2.633h6.35l.053-.592.12-1.337.063-.704h-6.586z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0z" fill="#1572B6" />
          <path d="M12 22.125l6.943-1.926L20.573 1.76H12v20.365z" fill="#33A9DC" />
          <path
            d="M12 9.64H6.112l.237 2.633H12V9.64zm0-5.208H5.643l.238 2.633H12V4.432zm0 12.16l-.012.003-2.936-.793-.188-2.104H6.22l.369 4.139 5.399 1.498.012-.003v-2.74z"
            fill="#EBEBEB"
          />
          <path
            d="M11.991 9.64v2.633h3.226l-.304 3.404-2.922.79v2.74l5.403-1.498.04-.445.62-6.942.064-.682h-6.127zm0-5.208v2.633h6.35l.053-.592.12-1.337.063-.704h-6.586z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            d="M16.19 18.62c.46.75 1.06 1.3 2.12 1.3.89 0 1.46-.45 1.46-1.06 0-.74-.58-1-1.56-1.43l-.54-.23c-1.55-.66-2.58-1.49-2.58-3.24 0-1.61 1.23-2.84 3.15-2.84 1.37 0 2.35.48 3.06 1.72l-1.67 1.07c-.37-.66-.77-.92-1.39-.92-.63 0-1.03.4-1.03.92 0 .64.4.9 1.33 1.3l.54.23c1.82.78 2.85 1.58 2.85 3.37 0 1.94-1.52 3-3.56 3-2 0-3.29-.95-3.92-2.2l1.74-1zm-7.55.18c.33.59.64 1.09 1.37 1.09.7 0 1.14-.27 1.14-1.34v-7.24h2.13v7.27c0 2.2-1.29 3.21-3.18 3.21-1.7 0-2.69-.88-3.19-1.95l1.73-1.04z"
            fill="#141414"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            d="M13.5 13.48h-2.56v7.48H8.83v-7.48H6.27v-1.78h7.23v1.78zm1.13 5.13c.57.54 1.35.93 2.27.93.96 0 1.53-.38 1.53-1.03 0-.62-.42-.91-1.49-1.32l-.68-.26c-1.58-.6-2.46-1.4-2.46-2.98 0-1.72 1.35-2.92 3.39-2.92 1.24 0 2.19.35 2.91.96l-1 1.52c-.52-.4-1.15-.68-1.91-.68-.86 0-1.35.38-1.35.95 0 .6.44.87 1.44 1.24l.69.26c1.73.65 2.57 1.46 2.57 3.09 0 1.88-1.43 3.05-3.68 3.05-1.4 0-2.61-.46-3.36-1.19l1.13-1.62z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#00B4D8" className="dark:fill-[#61DAFB]" />
          <g
            stroke="#00B4D8"
            className="dark:stroke-[#61DAFB]"
            strokeWidth="1.35"
            fill="none"
          >
            <ellipse cx="12" cy="12" rx="10" ry="4.1" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"
            fill="#0EA5E9"
            className="dark:fill-[#38BDF8]"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 1.85c-.31 0-.62.08-.89.24L3.25 6.62c-.55.32-.89.9-.89 1.54v9.08c0 .64.34 1.22.89 1.54l7.86 4.53c.55.32 1.23.32 1.78 0l7.86-4.53c.55-.32.89-.9.89-1.54V8.16c0-.64-.34-1.22-.89-1.54l-7.86-4.53a1.78 1.78 0 0 0-.89-.24z"
            fill="#339933"
          />
          <path
            d="M15.1 14.7c0 1.4-1.08 2.18-2.95 2.18-1.45 0-2.55-.52-3.04-1.54l1.14-.66c.35.62.94.96 1.86.96.98 0 1.56-.34 1.56-.92 0-.54-.38-.78-1.6-.99l-.63-.11c-1.42-.24-2.16-.86-2.16-1.97 0-1.25 1.07-2.08 2.66-2.08 1.29 0 2.21.45 2.74 1.32l-1.12.66c-.32-.51-.8-.76-1.58-.76-.82 0-1.32.33-1.32.82 0 .52.36.74 1.48.94l.63.11c1.56.27 2.33.86 2.33 2.04z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M11.914 1.5C6.88 1.5 7.2 3.68 7.2 3.68v2.26h4.82v.68H5.3S2 6.24 2 11.45c0 5.21 2.88 5.02 2.88 5.02h1.72v-2.41s-.09-2.88 2.83-2.88h4.88s2.74.04 2.74-2.65V4.06S17.46 1.5 11.914 1.5zM9.2 3.04a.88.88 0 1 1 0 1.76.88.88 0 0 1 0-1.76z"
            fill="#3776AB"
          />
          <path
            d="M12.086 22.5c5.034 0 4.714-2.18 4.714-2.18v-2.26h-4.82v-.68h6.72s3.3.38 3.3-4.83c0-5.21-2.88-5.02-2.88-5.02H17.4v2.41s.09 2.88-2.83 2.88H9.69s-2.74-.04-2.74 2.65v4.47s-.41 2.56 5.136 2.56zm2.714-1.54a.88.88 0 1 1 0-1.76.88.88 0 0 1 0 1.76z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M8.85 17.56s-.98.57.7.76c2.04.23 3.08.2 5.32-.22 0 0 .59.37 1.42.69-5.04 2.16-11.41-.12-7.44-1.23zm-.61-2.81s-1.1.81.58.99c2.17.22 3.88.24 6.84-.33 0 0 .41.42 1.06.65-6.1 1.78-12.88.14-8.48-1.31z"
            fill="#5382A1"
          />
          <path
            d="M13.12 11.48c1.24 1.43-.33 2.71-.33 2.71s3.16-1.63 1.71-3.68c-1.35-1.91-2.39-2.86 3.22-6.13 0 0-8.81 2.2-4.6 7.1z"
            fill="#E76F00"
          />
          <path
            d="M19.37 19.35s.73.6-.8 1.06c-2.9.88-12.06 1.14-14.61.03-.91-.4.8-.95 1.34-1.07.56-.12.88-.1.88-.1-1.01-.71-6.54 1.4-2.81 2.01 10.17 1.65 18.54-.74 16-1.93z"
            fill="#5382A1"
          />
          <path
            d="M14.79 2.5s2.15 2.15-2.04 5.46c-3.36 2.66-.77 4.17 0 5.9-1.96-1.77-3.4-3.33-2.44-4.78 1.42-2.13 5.36-3.16 4.48-6.58z"
            fill="#E76F00"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M4.6 18.6L7.6 2.8c.15-.78 1.24-.92 1.58-.2l3.14 6.53-7.72 9.47z" fill="#FFA000" />
          <path d="M4.6 18.6l7.72-9.47 2.22-4.24c.32-.61 1.2-.58 1.48.05l3.38 13.66-7.4 4.17-7.4-4.17z" fill="#F57C00" />
          <path d="M19.4 18.6l-2.32-11.9c-.13-.68-.98-.94-1.46-.45L4.6 18.6l7.4 4.17 7.4-4.17z" fill="#FFCA28" />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M13.86 22.9c-.58.73-1.76.33-1.77-.6l-.15-10.35h9.17c1.66 0 2.59 1.92 1.56 3.22l-8.81 7.73z"
            fill="#249361"
          />
          <path
            d="M10.14 1.1c.58-.73 1.76-.33 1.77.6l.15 10.35H2.89c-1.66 0-2.59-1.92-1.56-3.22L10.14 1.1z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6 0 1.846 1.846 0 0 1-.4-2.013l-2.48-2.48v6.53a1.838 1.838 0 1 1-1.512-.054V8.81a1.838 1.838 0 0 1-.997-2.413L7.63 3.666.452 10.844a1.55 1.55 0 0 0 0 2.188l10.48 10.48a1.55 1.55 0 0 0 2.186 0l10.43-10.394a1.55 1.55 0 0 0-.002-2.188z"
            fill="#F05032"
          />
        </svg>
      );

    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} fill-[#181717] dark:fill-[#FFFFFF]`}
          aria-hidden="true"
        >
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );

    case 'vercel':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} fill-[#151032] dark:fill-[#FFFFFF]`}
          aria-hidden="true"
        >
          <path d="M12 2L24 22H0L12 2z" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M17.58 2.26L9.74 9.57 4.78 5.83 2.5 7.06v9.88l2.28 1.23 4.96-3.74 7.84 7.31L21.5 19.9V4.1l-3.92-1.84zm-.12 14.32L12.1 12l5.36-4.58v9.16z"
            fill="#007ACC"
          />
          <path d="M17.58 2.26L21.5 4.1v15.8l-3.92 1.84V2.26z" fill="#1F9CF0" />
        </svg>
      );

    case 'database':
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );

    case 'web':
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19" />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M22.84 3.74L12.56 22.1a.62.62 0 0 1-1.08-.01L1.16 3.74a.62.62 0 0 1 .65-.92l10.22 1.83a.62.62 0 0 0 .22 0L22.2 2.82a.62.62 0 0 1 .64.92z"
            fill="#646CFF"
          />
          <path
            d="M16.64 1.38L9.14 2.85a.31.31 0 0 0-.25.29l-.46 7.77a.31.31 0 0 0 .38.32l2.09-.48a.31.31 0 0 1 .37.37l-.62 3.04a.31.31 0 0 0 .39.36l1.29-.39a.31.31 0 0 1 .39.36l-.99 4.78c-.06.3.34.47.5.21l.11-.17 6.13-12.23a.31.31 0 0 0-.33-.44l-2.15.42a.31.31 0 0 1-.36-.39l1.4-4.87a.31.31 0 0 0-.39-.39z"
            fill="#FFD62E"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12.25 1.2c-.34 1.22-.92 1.88-1.92 2.75C8.53 5.52 7 7.6 7 11.15c0 3.72 2.42 6.84 4.32 8.27l.37 3.38h.66l.28-3.36c1.9-1.42 4.37-4.53 4.37-8.29 0-3.55-1.58-5.63-3.38-7.2-.92-.81-1.15-1.52-1.37-2.75z"
            fill="#47A248"
          />
          <path
            d="M12.25 1.2c-.05.84-.12 18.23-.12 18.23l.5.01c1.9-1.42 4.37-4.53 4.37-8.29 0-3.55-1.58-5.63-3.38-7.2-.92-.81-1.15-1.52-1.37-2.75z"
            fill="#4FAA41"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#111111" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M8.5 16V8l8.8 11.3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v5.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 1.2L2.6 6.6v10.8L12 22.8l9.4-5.4V6.6L12 1.2z"
            fill="#00599C"
          />
          <path
            d="M12 1.2L21.4 6.6v10.8L12 22.8V12l9.4-5.4"
            fill="#004482"
            opacity="0.55"
          />
          <path
            d="M12 6.8c2.1 0 3.9 1.2 4.7 3l-2.4 1.3a2.5 2.5 0 1 0 0 1.8l2.4 1.3a5.2 5.2 0 1 1-4.7-7.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 1.2L2.6 6.6v10.8L12 22.8l9.4-5.4V6.6L12 1.2z"
            fill="#00599C"
          />
          <path
            d="M21.4 6.6L12 12l9.4 5.4V6.6z"
            fill="#659AD2"
            opacity="0.45"
          />
          <path
            d="M10.8 7.1a5 5 0 1 0 0 9.8 5 5 0 0 0 4.1-2.1l-2.1-1.2a2.6 2.6 0 1 1-2-4.1c1 0 1.8.5 2.2 1.3l2-1.2a5 5 0 0 0-4.2-2.5z"
            fill="#FFFFFF"
          />
          <path
            d="M16.1 10.6h.9v1h1v.9h-1v1h-.9v-1h-1v-.9h1v-1zm3.1 0h.9v1h1v.9h-1v1h-.9v-1h-1v-.9h1v-1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="5" fill="#005C84" />
          <path
            d="M5.2 14.8c2.2-5 6.8-8.2 11.4-7.4-1.2.9-2.2 2-2.7 3.3 1.4.3 2.5.9 3.2 1.9-1.1-.1-2.1 0-3 .4-.5 1.8-1.4 3.3-2.9 4.2-.8-.3-1.4-.9-1.9-1.6-1.2.4-2.6.2-4.1-.8z"
            fill="#FFFFFF"
          />
          <path
            d="M6 17.6h12"
            stroke="#F29111"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="13.7" cy="9.4" r="0.8" fill="#005C84" />
        </svg>
      );

    case 'androidstudio':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#202124" stroke="#3DDC84" strokeWidth="1.2" />
          <path
            d="M12 4.8L7.2 18.6l2-.6 1.2-3.5h3.2l1.2 3.5 2 .6L12 4.8zm-1 7.8L12 9.4l1 3.2h-2z"
            fill="#3DDC84"
          />
          <circle cx="12" cy="6.2" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
          <text
            x="12"
            y="16.2"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="60%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.8" fill="url(#canvaGrad)" />
          <path
            d="M15.8 9.2c-.6-.9-1.8-1.4-3-1.3-2.9.2-5 2.7-4.8 5.6.2 2.4 2 4 4.2 3.8 1.6-.1 2.9-.9 3.6-2.1"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="5" fill="#111111" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
          <path
            d="M5.5 7.4L18.5 14v2.6L5.5 10V7.4z"
            fill="#FFFFFF"
          />
          <path
            d="M5.5 16.6L18.5 10V7.4L5.5 14v2.6z"
            fill="#FFFFFF"
            opacity="0.9"
          />
        </svg>
      );

    case 'obs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#1E2024" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
          <path
            d="M12 5.2a3.8 3.8 0 0 1 3.6 5.1 3.8 3.8 0 0 0-3.1-1.9 3.7 3.7 0 0 1-1.8 4.4A3.8 3.8 0 0 1 12 5.2zm-5.9 9.4a3.8 3.8 0 0 1 2.6-5.6 3.8 3.8 0 0 0 .3 3.7 3.7 3.7 0 0 1 4.8.6 3.8 3.8 0 0 1-7.7 1.3zm11.8 0a3.8 3.8 0 0 1-6.2 1.3 3.8 3.8 0 0 0 3.2-1.8 3.7 3.7 0 0 1-1.8-4.4 3.8 3.8 0 0 1 4.8 4.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'msword':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="6" y="2.5" width="16" height="19" rx="2" fill="#2B7CD3" />
          <path d="M6 12h16v7.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V12z" fill="#185ABD" />
          <rect x="1.5" y="6" width="12" height="12" rx="2" fill="#103F91" />
          <path
            d="M4.3 9l1.2 6h1.2l.8-3.9L8.3 15h1.2l1.2-6H9.4l-.6 3.8L8 9H7l-.8 3.8L5.6 9H4.3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'msexcel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="6" y="2.5" width="16" height="19" rx="2" fill="#21A366" />
          <path d="M6 12h16v7.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V12z" fill="#107C41" />
          <rect x="1.5" y="6" width="12" height="12" rx="2" fill="#0B5A30" />
          <path
            d="M4.9 9l2 3-2 3h1.5l1.1-1.9L8.6 15h1.5l-2-3 2-3H8.6l-1.1 1.9L6.4 9H4.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'mspowerpoint':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="6" y="2.5" width="16" height="19" rx="2" fill="#F37B53" />
          <path d="M6 12h16v7.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V12z" fill="#D24726" />
          <rect x="1.5" y="6" width="12" height="12" rx="2" fill="#A92B15" />
          <path
            d="M5.4 9h2.7c1.4 0 2.2.8 2.2 2s-.8 2-2.2 2H6.8v2H5.4V9zm1.4 2.9h1.2c.6 0 .9-.3.9-.9s-.3-.9-.9-.9H6.8v1.8z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
