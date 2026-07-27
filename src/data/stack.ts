export const SKILL_CATEGORIES = [
  {
    name: "Languages",
    skills: [
      { name: "TypeScript", icon: "typescript", color: "3178C6" },
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "Python", icon: "python", color: "3776AB" },
      { name: "Rust", icon: "rust", color: "ffffff" },
      { name: "C", icon: "c", color: "A8B9CC" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "ffffff" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
      { name: "HTML5", icon: "html5", color: "E34F26" },
      { name: "CSS3", icon: "css", color: "663399" },
    ],
  },
  {
    name: "Backend & Runtime",
    skills: [
      { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
      { name: "FastAPI", icon: "fastapi", color: "009688" },
      { name: "Express.js", icon: "express", color: "ffffff" },
    ],
  },
  {
    name: "Database",
    skills: [
      { name: "MongoDB", icon: "mongodb", color: "47A248" },
      { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
      { name: "SQLite", icon: "sqlite", color: "003B57" },
      { name: "Supabase", icon: "supabase", color: "3ECF8E" },
      { name: "MySQL", icon: "mysql", color: "4479A1" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "git", color: "F05032" },
      { name: "GitHub", icon: "github", color: "ffffff" },
      { name: "Figma", icon: "figma", color: "F24E1E" },
      { name: "Docker", icon: "docker", color: "2496ED" },
      { name: "Linux", icon: "linux", color: "FCC624" },
      { name: "Vercel", icon: "vercel", color: "ffffff" },
    ],
  },
];

export const SKILLS_ICONS = SKILL_CATEGORIES.flatMap((c) => c.skills);
