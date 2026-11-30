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
  /** Optional sticker (transparent image) that pops onto the photo in the viewer. */
  sticker?: string;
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
  scrollPrompt: "scroll down :)",
  chapters: [
    {
      id: "story",
      navLabel: "my story",
      eyebrow: "chapter 1 – where it all started",
      yearLabel: "2015",
      title: "my early life",
      story:
        "I was born in Hangzhou, China, and spent most of my childhood traveling within Asia! Now, I'm exploring a career pathway in STEM in the US!",
      theme: "ivory",
      image: {
        label: "me at a local boba shop",
        path: "/images/photos/boba.webp",
        alt: "Me at a local boba shop",
        aspectRatio: "4/5",
      },
      cameoImage: {
        label: "little me in hangzhou, china",
        path: "/images/photos/little-me.webp",
        alt: "Picture of me as a child in Hangzhou, China",
        aspectRatio: "3/4",
      },
      highlights: ["Artist", "Content Creator", "Student Leader"],
    },
    {
      id: "about",
      navLabel: "about me",
      eyebrow: "chapter 2 – learning new stuff",
      yearLabel: "2020–2024",
      title: "a little about me",
      story:
        "Transitioning out of the pandemic, I learned to explore my opportunities as a student and creator online. In the process, I discovered a love for online creation as well as WEB Development and design, as well as activities like Dance and Stagecraft.",
      theme: "blue",
      image: {
        label: "beginning stagecraft, 2024",
        path: "/images/photos/stagecraft.webp",
        alt: "Me in beginning stagecraft in 2024",
        aspectRatio: "3/4",
      },
      cameoImage: {
        label: "my first programmed webpage!",
        path: "/images/photos/first-webpage.webp",
        alt: "Screenshot of my first programmed webpage",
        aspectRatio: "3/4",
      },
      highlights: ["Digital Art", "Dance", "HTML & CSS"],
    },
    {
      id: "work",
      navLabel: "what i'm up to",
      eyebrow: "chapter 3 – making things",
      yearLabel: "2026 ftc robotics regionals",
      title: "what i've been up to",
      story:
        "Through my passion in content creation and web development, I branched out my interests in programming in an FTC robotics team, and led as a student leader in multiple Media non-profits.",
      theme: "coral",
      image: {
        label: "the team!",
        path: "/images/photos/wildcats-2026.webp",
        alt: "My FTC robotics team at the 2026 regionals",
        aspectRatio: "16/10",
        sticker: "/images/decor/holy-moly.webp",
      },
      cameoImage: {
        label: "overview of my recent robot",
        path: "/images/photos/robot-overview.webp",
        alt: "A picture of my recent robot for the 2026-2027 FTC season",
        aspectRatio: "3/4",
      },
      highlights: ["Java", "Graphic Design", "Leadership"],
    },
    {
      id: "present",
      navLabel: "say hi",
      eyebrow: "chapter 4 – right now",
      yearLabel: "present day",
      title: "currently working on...",
      story:
        "I'm currently exploring new opportunities in content creation, and STEM fields. I'm excited to connect with like-minded individuals and collaborate on projects that make a positive impact.",
      theme: "ink",
      image: {
        label: "renfaire 2026",
        path: "/images/photos/renfaire.webp",
        alt: "Photo of me at the Renfaire 2026 event, holding a sword.",
        aspectRatio: "4/5",
      },
      cameoImage: {
        label: "my original character, feng",
        path: "/images/photos/feng.webp",
        alt: "Drawing of my original character, Feng",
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
        label: "2000s style study tool",
        path: "/images/photos/grade-calculator.webp",
        alt: "Screenshot of my 2000s style study tool",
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
        alt: "The home screen of TapTension, my AI typing game",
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
        alt: "Team photo of FTC team Gamma Rocks",
        aspectRatio: "16/10",
      },
    },
  ],
  album: [
    {
      label: "family photo, 2014",
      path: "/images/photos/family-2014.webp",
      alt: "A family photo taken at a dinner table in 2014",
      aspectRatio: "3/2",
    },
    {
      label: "family trip, 2019",
      path: "/images/photos/family-2019.webp",
      alt: "A family photo taken in front of a statue in 2019",
      aspectRatio: "3/4",
    },
    {
      label: "playground in china",
      path: "/images/photos/china.webp",
      alt: "Three kids playing on a playground in China",
      aspectRatio: "1/1",
    },
  ],
  contact: {
    eyebrow: "say hi!",
    title: "let's connect!",
    note: "questions? just send me an email!",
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
