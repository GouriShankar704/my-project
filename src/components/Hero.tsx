import React from "react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export default function Hero() {
  return (
    <section id="hero" className="relative py-20 px-4 lg:py-36">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `linear-gradient(135deg, rgba(99,102,241,0.3), rgba(124,58,237,0.25)), url(${heroBg})` }}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-2/3 text-center lg:text-left">
          <div className="mb-6 inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Student / Developer
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300">Gourav</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            I build backend systems and explore cloud & AI—crafting scalable solutions and learning every step of the way.
          </p>

          <div className="flex items-center justify-center lg:justify-start gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="xl" asChild>
              <a href="/gourav_cv.jpg" download>Download CV</a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="#projects">View Projects</a>
            </Button>
          </div>
        </div>

        <div className="w-full lg:w-1/3 flex items-center justify-center">
          <div className="glass-card p-6 w-full max-w-sm text-center transform transition-all hover:scale-105 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="rounded-xl overflow-hidden mb-4">
              <img src={heroBg} alt="Hero" className="w-full h-40 object-cover rounded-lg" />
            </div>
            <div className="text-sm text-muted-foreground">Passionate about backend development, cloud technologies, and practical AI.</div>
          </div>
        </div>
      </div>

      {/* Decorative floating shapes */}
      <div className="pointer-events-none absolute left-8 top-20 w-40 h-40 rounded-full bg-indigo-400/10 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute right-12 bottom-24 w-56 h-56 rounded-full bg-purple-400/10 blur-3xl animate-blob animate-delay-200" />
    </section>
  );
}
