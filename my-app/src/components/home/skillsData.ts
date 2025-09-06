export interface Skill {
  name: string;
  icon?: string; // Emoji or icon string
}

export const skills: Skill[] = [
  { name: "HTML", icon: "🔤" },
  { name: "CSS", icon: "🎨" },
  { name: "Tailwind CSS", icon: "💨" },
  { name: "JavaScript", icon: "🟡" },
  { name: "TypeScript", icon: "🔵" },
  { name: "React.js", icon: "⚛️" },
  { name: "Next.js", icon: "⏭️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Express.js", icon: "🚂" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Mongoose", icon: "🐍" },
  { name: "Git & GitHub", icon: "🐙" },
  { name: "Redux", icon: "🔁" },
  { name: "Zustand", icon: "🧠" },
  { name: "Postman", icon: "📬" },
  { name: "JWT & NextAuth", icon: "🔐" }
];