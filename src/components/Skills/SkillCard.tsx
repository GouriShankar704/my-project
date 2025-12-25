import React from "react";
import { Badge } from "@/components/ui/badge";

type Skill = {
  name: string;
  meta?: string;
  icon?: React.ReactNode;
};

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="p-4 rounded-2xl border border-border/30 glass-card hover:scale-105 transition-transform duration-300">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-primary font-bold">{skill.icon ?? skill.name.charAt(0)}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{skill.name}</div>
            {skill.meta && <div className="text-sm text-muted-foreground">{skill.meta}</div>}
          </div>
          <div className="mt-2 flex gap-2">
            <Badge variant="secondary" className="text-xs">Experienced</Badge>
            <Badge variant="muted" className="text-xs">Interview Ready</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
