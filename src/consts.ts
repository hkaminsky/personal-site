import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Harrison Kaminsky",
  EMAIL: "hdkamin@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 2,
  NUM_WORKS_ON_HOMEPAGE: 1,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
  NUM_AWARDS_ON_HOMEPAGE: 2,
};

export const HOME: Metadata = {
  TITLE: "Harrison Kaminsky | Digital Product Leader",
  DESCRIPTION: "Harrison Kaminsky is a Brooklyn-based digital product leader at Work & Co who has led award-winning work for brands like Gatorade, Samsung, and Meta.",
};

export const BLOG: Metadata = {
  TITLE: "Writing",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Selected product work for brands like Gatorade, Traeger, AccuWeather, and Samsung, plus awards and recognition.",
};

export const AWARDS: Metadata = {
  TITLE: "Awards & Recognition",
  DESCRIPTION: "Recognition and awards received for outstanding work and achievements.",
};

export const NOT_FOUND: Metadata = {
  TITLE: "Page not found",
  DESCRIPTION: "This page doesn't exist or has moved.",
};

export const PROJECTS_PASSWORD = "kaminskyproject";

export const SOCIALS: Socials = [
  { 
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/harrisonkaminsky/",
  },
  { 
    NAME: "twitter-x",
    HREF: "https://x.com/Harry_Kaminsky",
  }
];