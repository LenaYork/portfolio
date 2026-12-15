export interface Project {
  id: string;
  title: string;
  description: string;
  note?: string;
  type: 'web' | 'mobile' | 'desktop';
  status: 'live' | 'prototype' | 'in-development';
  techStack: string[];
  imageUrl?: string;
  imageAlt?: string;
  demoUrl?: string;
  githubUrl?: string;
}