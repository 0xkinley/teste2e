export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function parseResumeText(text: string): {
  skills: string[];
  experience: string;
} {
  const lines = text.split("\n").filter((l) => l.trim());
  const skills: string[] = [];
  const experienceLines: string[] = [];

  const skillKeywords = /skills?|technologies|tech stack|tools|proficient/i;
  const expKeywords = /experience|work history|employment|positions?/i;

  let inSkills = false;
  let inExp = false;

  for (const line of lines) {
    if (skillKeywords.test(line)) { inSkills = true; inExp = false; continue; }
    if (expKeywords.test(line)) { inExp = true; inSkills = false; continue; }

    if (inSkills && line.trim()) {
      const parsed = line.split(/[,|•·\-\/]/).map((s) => s.trim()).filter((s) => s.length > 1 && s.length < 40);
      skills.push(...parsed);
    }
    if (inExp && line.trim()) {
      experienceLines.push(line.trim());
    }
    if (skills.length > 20) inSkills = false;
    if (experienceLines.length > 15) inExp = false;
  }

  return {
    skills: [...new Set(skills)].slice(0, 20),
    experience: experienceLines.slice(0, 8).join("\n"),
  };
}
