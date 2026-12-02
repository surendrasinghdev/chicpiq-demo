import Icon from './Icon';
import { EMAIL, waUrl } from '@/lib/store';

export function SocialLinks() {
  const links = [
    ['whatsapp', waUrl(), 'WhatsApp'],
    ['mail', `mailto:${EMAIL}`, 'Email'],
  ];
  return (
    <ul className="flex items-center gap-2">
      {links.map(([icon, url, label]) => (
        <li key={icon}>
          <a href={url} className="grid size-10 place-items-center rounded-full border border-line transition hover:border-red hover:text-red" aria-label={label} {...(icon === 'mail' ? {} : { target: '_blank', rel: 'noopener' })}>
            <Icon name={icon} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
