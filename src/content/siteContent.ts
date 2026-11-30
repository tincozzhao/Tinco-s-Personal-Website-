/**
 * This is the only file you need to edit to change the text or photos.
 *
 * Photos live in /public/images/photos as optimized .webp files, each with a
 * small "-sm.webp" twin used for thumbnails. To add one, export it at about
 * 1600px on the long edge (plus a 640px "-sm" copy) and point `path` at it,
 * e.g. "/images/photos/my-photo.webp". Empty paths render a placeholder frame.
 * Keep alt text descriptive.
 */

export type Theme = "ivory" | "blue" | "coral" | "ink";

export interface ImagePlaceholder {
  label: string;
  path: string;
  alt: string;
  aspectRatio: `${number}/${number}`;
}

export interface Chapter {
  id: string;
  navLabel: string;
  eyebrow: string;
  yearLabel: string;
  title: string;
  story: string;
  theme: Theme;
  image: ImagePlaceholder;
  cameoImage: ImagePlaceholder;
  highlights: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  summary: string;
  role: string;
  tools: string[];
  outcome: string;
  moreInfoHref: string;
  image: ImagePlaceholder;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  monogram: string;
  introduction: string;
  scrollPrompt: string;
  chapters: Chapter[];
  projects: Project[];
  /** Extra photos that only appear in the Photo Gallery. */
  album: ImagePlaceholder[];
  contact: {
    eyebrow: string;
    title: string;
    note: string;
    emailLabel: string;
    socialLinks: SocialLink[];
  };
}

export const siteContent: SiteContent = {
  name: "Tinco Zhao",
  monogram: "TZ",
  introduction:
    "Hi! I'm currently a Senior at Arcadia High School in Arcadia, California. I love exploring new ideas and sharing projects with peers to make a difference in my community.",
  scrollPrompt: "SCROLL TO GROW",
  chapters: [
    {
      id: "story",
      navLabel: "Story",
      eyebrow: "CHAPTER 01 / THE BEGINNING",
      yearLabel: "2015",
      title: "MY\nEARLY\nLIFE",
      story:
        "I was born in Hangzhou, China, and spent most of my childhood traveling within Asia! Now, I'm exploring a career pathway in STEM in the US!",
      theme: "ivory",
      image: {
        label: "Me at local boba shop",
        path: "/images/photos/boba.webp",
        alt: "Replace with a description of your childhood photograph",
        aspectRatio: "4/5",
      },
      cameoImage: {
        label: "Little me in Hangzhou, China",
        path: "/images/photos/little-me.webp",
        alt: "Picture of me as a child in Hangzhou, China",
        aspectRatio: "3/4",
      },
      highlights: ["Artist", "Content Creator", "Student Leader"],
    },
    {
      id: "about",
      navLabel: "About",
      eyebrow: "CHAPTER 02 / LEARNING OUT LOUD",
      yearLabel: "2020-2024",
      title: "CURIOSITY\nBECAME A\nCOMPASS",
      story:
        "Transitioning out of the pandemic, I learned to explore my opportunities as a student and creator online. In the process, I discovered a love for online creation as well as WEB Development and design, as well as activities like Dance and Stagecraft.",
      theme: "blue",
      image: {
        label: "Beginning Stagecraft 2024",
        path: "/images/photos/stagecraft.webp",
        alt: "Replace with a description of your learning",
        aspectRatio: "3/4",
      },
      cameoImage: {
        label: "My First Programmed Webpage!",
        path: "/images/photos/first-webpage.webp",
        alt: "Replace with a small supporting learning photo",
        aspectRatio: "3/4",
      },
      highlights: ["Digital Art", "Dance", "HTML & CSS"],
    },
    {
      id: "work",
      navLabel: "Work",
      eyebrow: "CHAPTER 03 / MAKING THINGS",
      yearLabel: "2026- FTC ROBOTICS REGIONALS",
      title: "RECENT\nACTIVITIES\n",
      story:
        "Through my passion in content creation and web development, I branched out my interests in programming in an FTC robotics team, and led as a student leader in multiple Media non-profits.",
      theme: "coral",
      image: {
        label: "[WORKSPACE PHOTO]",
        path: "/images/photos/wildcats-2026.webp",
        alt: "Replace with a description of your workspace photograph",
        aspectRatio: "16/10",
      },
      cameoImage: {
        label: "OVERVIEW OF MY RECENT ROBOT",
        path: "/images/photos/robot-overview.webp",
        alt: "A picture of my recent robot for the 2026-2027 FTC season",
        aspectRatio: "3/4",
      },
      highlights: ["Java", "Graphic Design", "Leadership"],
    },
    {
      id: "present",
      navLabel: "Contact",
      eyebrow: "CHAPTER 04 / RIGHT NOW",
      yearLabel: "PRESENT DAY",
      title: "THE NEXT\nCHAPTER IS\nOPEN",
      story:
        "I'm currently exploring new opportunities in content creation, and STEM fields. I'm excited to connect with like-minded individuals and collaborate on projects that make a positive impact.",
      theme: "ink",
      image: {
        label: "Renfaire 2026",
        path: "/images/photos/renfaire.webp",
        alt: "Photo of me at the Renfaire 2026 event, holding a sword.",
        aspectRatio: "4/5",
      },
      cameoImage: {
        label: "IMAGE OF MY Original Character, Feng",
        path: "/images/photos/feng.webp",
        alt: "Replace with a small supporting present-day photo",
        aspectRatio: "3/4",
      },
      highlights: ["Digital Art", "AI Crowdfunding", "Machine Learning"],
    },
  ],
  projects: [
    {
      id: "project-one",
      number: "01",
      title: "2000s Style Study Tool",
      summary: "An academic tool in the style of Mac OS X that calculates AP Exam Scores & provides study resources.",
      role: "Developer",
      tools: ["AI Chatbot", "AP Score Predictor", "TO-DO List"],
      outcome: "Inspired from early 2000s designs, I created an online study tool to help high school students prepare for AP exams through a customizable task list, AI chatbot, and AP score predictor.",
      moreInfoHref: "https://tincozzhao.github.io/Study-Chatbot---Grade-Calculator/",
      image: {
        label: "[PROJECT IMAGE 01]",
        path: "/images/photos/grade-calculator.webp",
        alt: "Replace with a description of project one",
        aspectRatio: "16/10",
      },
    },
    {
      id: "project-two",
      number: "02",
      title: "AI Typing Game",
      summary: "An AI-powered typing game that generates customized challenges for the user",
      role: "Programmer & Designer",
      tools: ["VS Code", "Github", "Gemini API"],
      outcome: "This project was created to target users who have trouble typing due to hand disabilities, or for practice in general.",
      moreInfoHref: "",
      image: {
        label: "TapTension",
        path: "/images/photos/ai-typing-game.webp",
        alt: "A Picture of the homescreen of TapTension ",
        aspectRatio: "16/10",
      },
    },
    {
      
      id: "project-three",
      number: "03",
      title: "FTC Robotics Gamma Rocks",
      summary: "Gamma Rocks 25735 is an all-girls FTC team based in Arcadia, California. We strive to innovate, investigate, and most importantly collaborate amongst the First Tech Challenge community.",
      role: "Team Captain & Lead Programmer",
      tools: ["Android Studio", "Java", "Robot Controller App"],
      outcome: "As a team captain and lead programmer, I led the team to design and program a robot for the 2026-2027 FTC season. We competed in regional competitions and advanced to state-level events, showcasing our skills in robotics and teamwork.",
      moreInfoHref: "",
      image: {
        label: "Robotics Team Photo",
        path: "/images/photos/gamma-rocks.webp",
        alt: "Replace with a description of project three",
        aspectRatio: "16/10",
      },
    },
  ],
  album: [
    {
      label: "Family photo, 2014",
      path: "/images/photos/family-2014.webp",
      alt: "A family photo taken at a dinner table in 2014",
      aspectRatio: "3/2",
    },
    {
      label: "Family trip, 2019",
      path: "/images/photos/family-2019.webp",
      alt: "A family photo taken in front of a statue in 2019",
      aspectRatio: "3/4",
    },
    {
      label: "Playground in China",
      path: "/images/photos/china.webp",
      alt: "Three kids playing on a playground in China",
      aspectRatio: "1/1",
    },
  ],
  contact: {
    eyebrow: "WHAT'S NEXT?",
    title: "LET'S\nCONNECT.",
    note: "Questions & Concerns?",
    emailLabel: "zhaaot@gmail.com",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/tinco-zhao/",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/4kanee_/",
      },
    ],
  },
};
