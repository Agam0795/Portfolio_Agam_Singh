import type { SocialLink } from '../data/portfolio';

export function SocialIcon({ id, className = 'h-4 w-4' }: { id: SocialLink['id']; className?: string }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
            d="M2 22l1.45-5.2A9.85 9.85 0 1 1 7 20.65Z"
          />
          <path d="M8.4 6.7c-.5 0-1.8 1.1-1.8 2.8 0 1.5 1.2 3.3 2.7 4.8 1.5 1.6 4.2 3 5.8 3 1.2 0 2.7-.9 2.8-2.4 0-.4-.1-.5-.4-.7l-2.5-1.2c-.3-.1-.5-.1-.7.2l-1.1 1.3c-.2.2-.4.2-.7.1a8.5 8.5 0 0 1-3.4-3.2c-.2-.3-.1-.5.1-.7l.9-1.1c.1-.2.1-.4 0-.7l-.9-2c-.2-.3-.5-.2-.8-.2Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.34V9.87H5.86v7.47h2.48ZM7.1 8.85a1.44 1.44 0 1 0 0-2.88 1.44 1.44 0 0 0 0 2.88ZM18.14 17.34v-4.1c0-2.2-1.18-3.22-2.75-3.22a2.37 2.37 0 0 0-2.15 1.18h-.03V9.87H10.8v7.47h2.48v-3.7c0-.97.18-1.92 1.39-1.92 1.19 0 1.2 1.11 1.2 1.98v3.64h2.27Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
