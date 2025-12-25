import React, { useState } from "react";
import SkillCard from "./SkillCard";
import { Badge } from "@/components/ui/badge";

const DATA = {
  Frontend: [
    { name: "React", meta: "TypeScript" },
    { name: "JavaScript", meta: "ES6+" },
    { name: "TypeScript" },
    { name: "HTML & CSS" },
  ],
  Backend: [
    { name: "Java", meta: "Spring" },
    { name: "Node.js", meta: "Express" },
    { name: "Python", meta: "Flask / Django" },
  ],
  Database: [
    { name: "MySQL" },
    { name: "MongoDB" },
    { name: "PostgreSQL" },
  ],
  "Tools & Platforms": [
    { name: "Git & GitHub" },
    { name: "Docker" },
    { name: "AWS" },
  ],
};

export default function SkillsGrid() {
  const categories = Object.keys(DATA);
  const [active, setActive] = useState<string>("Frontend");

  return (
    <section id="skills" className="py-20 px-4 bg-muted/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Skills</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Tools & Technologies I Use</h3>
            <p className="text-muted-foreground mt-2 max-w-xl">Interactive skill cards grouped by category — hover for details and use the filters to focus your recruiter.</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-3 py-2 rounded-full text-sm transition-all duration-200 ${active === c ? 'bg-primary text-primary-foreground' : 'bg-muted/30 text-muted-foreground'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DATA[active].map((s) => (
            <SkillCard key={s.name} skill={s} />
          ))}
        </div>

        <div className="mt-8 text-sm text-muted-foreground">Need a tailored skills layout? I can add an interactive radar chart or badges unlocked UI.</div>
      </div>
    </section>
  );
}
