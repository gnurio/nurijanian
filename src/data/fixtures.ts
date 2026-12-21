// Shared data for all design variants
// This file re-exports from source files to provide a single import point

import { writingItems, WritingItem } from './writing';
import { appearances } from './appearances';
import { exaptationDefinition, exaptationEtymology, exaptationExamples, ExaptationExample } from './curiosities';

export { exaptationDefinition, exaptationEtymology, exaptationExamples };
export type { ExaptationExample };

export interface Project {
  title: string;
  description: string;
  url: string;
  type: 'app' | 'tool' | 'business';
  tags?: string[];
}

export type { WritingItem };

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export const profile = {
  name: "George Nurijanian",
  title: "Product Manager",
  location: "online",
  status: "available",
  bio: "product leader | builder | mentor | 'genuine pleasure to work with'"
};

export const projects: Project[] = [
  {
    title: "prodmgmt.world",
    description: "Making a system for Product Management without so much guesswork. Community and resources for product managers navigating the AI era.",
    url: "https://prodmgmt.world",
    type: "business",
    tags: ["Community", "Product Management", "AI"]
  }
];

// Re-export writing items (filter out appearances as they're shown separately)
// Writing section is hidden for now; set to true to bring it back.
export const showWriting = false;
export const writing = writingItems.filter(item => item.type !== 'appearance');

// Quick links are hidden for now (only LinkedIn and X are shown).
// Previous entries: Resume (Google Doc CV), Weekly insights (nurijanian.substack.com),
// Long-form writing (x.com/nurijanian/articles).
export const quickLinks: { label: string; url: string; description: string }[] = [];

export { appearances };

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/g-nurijanian/",
    handle: "g-nurijanian"
  },
  {
    name: "X",
    url: "https://x.com/nurijanian",
    handle: "@nurijanian"
  }
];
