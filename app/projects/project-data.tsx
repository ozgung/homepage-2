export interface Project {
  title: string;
  year: number;
  description: string;
  url: string;
  icon?: string;
}

export const projects: Project[] = [
  {
    title: "Dailies: AI Film Studio",
    year: 2026,
    description: "AI film studio for iPhone: from one line to a short film",
    url: "https://makedailies.com/",
    icon: "/projects/dailies.png",
  },
  {
    title: "OZ: Video Effects & Cam",
    year: 2022,
    description: "Creative video effects app for iOS",
    url: "https://ozapp.co",
    icon: "/projects/oz.png",
  },
  {
    title: "Martı: AI Coding Benchmark",
    year: 2026,
    description: "The same three.js seagull game built by different AI coding models, to play and compare",
    url: "https://ozgungenc.com/marti/",
  },
  {
    title: "VR Résumé",
    year: 2014,
    description: "My old 3D and React based resume to view in Virtual Reality",
    url: "https://ozgungenc.com/reactvr/",
  }

];
