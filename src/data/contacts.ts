import type { LucideIcon } from 'lucide-react';
import { Github, Linkedin, Mail } from 'lucide-react';

export type ContactLink =
  | { id: string; label: string; icon: LucideIcon; href: string }
  | { id: string; label: string; icon: LucideIcon; copyText: string };

export const contactLinks: ContactLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/helenbaryshava/',
  },
  {
    id: 'github',
    label: 'GitHub',
    icon: Github,
    href: 'https://github.com/LenaYork',
  },
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    copyText: 'YOUR-PUBLIC-EMAIL',
  },
];