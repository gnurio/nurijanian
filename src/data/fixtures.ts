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
  },
  {
    title: "Crate Wall",
    description: "An infinite, interactive gallery celebrating the extravagant visual culture of Southern rap, from Houston's DJ Screw to the diamond-encrusted artwork of No Limit and Cash Money. Dig through 85 real album covers, discover the designers behind them, then flip to an alternate universe of AI-generated records that never existed.",
    url: "https://crate-wall.vercel.app/",
    type: "app",
    tags: ["Music", "Design", "AI"]
  },
  {
    title: "Rewind",
    description: "Rewind turns your browser into a '90s living room. Pick a handwritten VHS tape or bring your own video, slide it into the VCR, and watch it on a glowing tube TV, complete with the soft picture, tape hiss, and mechanical clunk of movie night.",
    url: "https://rewind-mu-seven.vercel.app/",
    type: "app",
    tags: ["Movies", "Nostalgia"]
  },
  {
    title: "Geometrier",
    description: "Posters drawn from mathematics, printed in four inks.",
    url: "https://geometrier.com/",
    type: "business",
    tags: ["Posters", "Mathematics", "Design"]
  },
  {
    title: "agentharnesses.dev",
    description: "How every agentic coding harness works, what it supports, and how to choose one for your team.",
    url: "https://www.agentharnesses.dev/",
    type: "tool",
    tags: ["AI", "Coding Agents", "Guide"]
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
