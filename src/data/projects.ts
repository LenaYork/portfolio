import type { Project } from '../types';

const img = (name: string) => `${import.meta.env.BASE_URL}images/projects/${name}`;

export const projects: Project[] = [
  {
    id: 'diachron',
    title: 'DiaChron',
    description:
      'Time zone app for people who work with colleagues, students or friends in different countries: city cards, names grouped by color, day/night hints, light and dark theme, RU and EN.',
    note: 'Your data stays on your device. Code is private.',
    techStack: ['React', 'TypeScript', 'LocalStorage'],
    type: 'web',
    status: 'live',
    demoUrl: 'https://diachron.netlify.app',
    imageUrl: img('diachron.png'),
    imageAlt: 'DiaChron home screen with city cards',
  },
  {
    id: 'cafe-site',
    title: 'Café Website',
    description:
      'Bilingual (English/Greek) website for a café with an animated video footer and a virtual assistant that answers FAQs and suggests menu items.',
    note: 'Frontend only.',
    techStack: ['React', 'TypeScript'],
    type: 'web',
    status: 'live',
    demoUrl: 'https://greekcafe.netlify.app',
    imageUrl: img('cafe-site.png'),
    imageAlt: 'Café website with a carousel of popular dishes',
  },
  {
    id: 'yakori',
    title: 'Yakori: Mental Wellness App',
    description:
      'Offline-first mobile app for psychological self-support. Everything works without internet and your data never leaves your phone.',
    note: 'Not a substitute for professional help.',
    techStack: ['React Native', 'Context API', 'AsyncStorage', 'React Navigation'],
    type: 'mobile',
    status: 'prototype',
    imageUrl: img('yakori-app.png'),
    imageAlt: 'Yakori app welcome screen',
  },
];