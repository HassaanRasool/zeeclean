import { MessageCircle } from 'lucide-react';
import { quoteLink } from '@/components/layout/PageShell';

/** Services that are offered but have no page of their own yet. */
export const MoreServices = ({ names }: { names: string[] }) => (
  <ul className="mt-4 lg:mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
    {names.map((name) => (
      <li key={name}>
        <a
          href={quoteLink(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 h-full rounded-2xl bg-fog hover:bg-navy hover:text-white p-4 lg:p-5 transition-colors"
        >
          <span className="flex-1">
            <span className="block text-lg font-bold leading-tight">{name}</span>
            <span className="block mt-1">Ask on WhatsApp</span>
          </span>
          <MessageCircle className="w-6 h-6 shrink-0 text-leaf" />
        </a>
      </li>
    ))}
  </ul>
);
