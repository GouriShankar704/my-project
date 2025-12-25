import React from "react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/gourav28.jpg";

export default function CVPanel() {
  return (
    <aside className="hidden lg:block fixed right-8 top-28 w-80 z-40">
      <div className="glass-card p-4 flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary">
          <img src={profileImg} alt="Gourav" className="w-full h-full object-cover" />
        </div>
        <div className="text-center">
          <h4 className="font-bold">Gourav</h4>
          <p className="text-sm text-muted-foreground">Student · Developer</p>
        </div>

        <div className="w-full text-left space-y-2">
          <h5 className="text-sm font-semibold">Download</h5>
          <Button variant="glow" size="sm" asChild>
            <a href="/gourav_cv.jpg" download>Download CV</a>
          </Button>
        </div>

        <div className="w-full text-left">
          <h5 className="text-sm font-semibold">Quick Info</h5>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>Backend Developer</li>
            <li>Cloud & AI Enthusiast</li>
            <li>Currently: BCA Student</li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
