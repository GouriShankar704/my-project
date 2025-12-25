import { Github, Linkedin, Twitter, Mail, MapPin, ArrowDown, Sparkles, Rocket, Code2, GraduationCap, Target, Send, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProfilePhoto from "@/components/ProfilePhoto";
import ThemeToggle from "@/components/ThemeToggle";
import Hero from "@/components/Hero";
import CVPanel from "@/components/CVPanel";
import SkillsGrid from "@/components/Skills/SkillsGrid";
import heroBg from "@/assets/hero-bg.jpg";
import profileImg from "@/assets/gourav28.jpg";



const educationData = [
  {
    year: "Future Goal",
    degree: "Destination: Backend Developer + Cloud + AI Engineer",
    institution: "Building scalable, intelligent, and impactful systems.",
    location: "",
    description: "To become a skilled Backend Developer with strong expertise in Cloud Computing and Artificial Intelligence, building scalable, intelligent, and impactful systems.",
  },
  {
    year: "2023 - 2027",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Midnapore College (Autonomous)",
    location: "Midnapore, West Bengal, India",
    description: "From village roads to city systems — learning software, backend development, and modern computing.",
  },
  {
    year: "2021 - 2022",
    degree: "Higher Secondary (HS)",
    institution: "WBCHSE",
    location: "West Bengal, India",
    description: "The road widened — discipline, consistency, and interest in technology began to grow.",
  },
  {
    year: "2020",
    degree: "Secondary (Madhyamik)",
    institution: "WBBSE",
    location: "West Bengal, India",
    description: "The road widened — discipline, consistency, and interest in technology began to grow.",
  },
  {
    year: "Primary Education",
    degree: "Dahala High School — Primary & Early Education",
    institution: "Dahala Village, West Bengal, India",
    location: "Dahala Village, West Bengal, India",
    description: "The starting point of my journey — learning basics from a village classroom.",
  },
];

const futurePlansData = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Master Advanced Technologies",
    description: "Deep dive into AI/ML, blockchain, and cloud-native development",
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Build Impactful Products",
    description: "Create solutions that solve real-world problems at scale",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Lead Innovation",
    description: "Aspire to lead tech teams and drive cutting-edge projects",
  },
];

const socialLinks = [
  { icon: <Github className="w-6 h-6" />, label: "GitHub", href: "https://github.com", color: "hover:text-foreground" },
  { icon: <Linkedin className="w-6 h-6" />, label: "LinkedIn", href: "https://linkedin.com", color: "hover:text-secondary" },
  { icon: <Twitter className="w-6 h-6" />, label: "Twitter", href: "https://twitter.com", color: "hover:text-secondary" },
  { icon: <Mail className="w-6 h-6" />, label: "Email", href: "mailto:hello@example.com", color: "hover:text-accent" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card px-6 py-3 flex items-center justify-between">
            <span className="text-xl font-bold gradient-text">Portfolio</span>
            <div className="hidden md:flex items-center gap-6">
              {["About", "Skills", "Education", "Plans", "CV", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="glow" size="sm" asChild>
                <a href="/gourav_cv.jpg" download target="_blank" rel="noopener noreferrer">Download CV</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <CVPanel />
      <Hero />

      {/* Profile Photo Section */}
      <section id="profile-photo" className="py-24 px-4 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Get to Know Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Meet <span className="gradient-text">Gourav</span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A passionate developer crafting exceptional digital experiences
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <ProfilePhoto
                src={profileImg}
                alt="Gourav - Professional Portrait"
                animated={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CV / Resume Section */}
      <section id="cv" className="py-24 px-4 bg-gradient-to-br from-background to-primary/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Resume</h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              My <span className="gradient-text">CV</span>
            </h3>
            <p className="text-muted-foreground mt-4">Click the image to view or download my CV. Place your CV image at <code>/gourav_cv.jpg</code> in the <code>public/</code> folder.</p>
          </div>
          <div className="flex justify-center">
            <a href="/gourav_cv.jpg" target="_blank" rel="noopener noreferrer" download>
              <img src="/gourav_cv.jpg" alt="Gourav CV" className="w-full max-w-2xl rounded-xl shadow-lg" />
            </a>
          </div>
          <div className="flex justify-center mt-8">
            <Button variant="glow" asChild>
              <a href="/gourav_cv.jpg" download target="_blank" rel="noopener noreferrer">Download CV</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary/20 to-transparent rounded-tr-full" />
                
                <div className="relative z-10">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden mb-6">
                    <img src={profileImg} alt="Gourav - Portrait" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>Your City, Country</span>
                  </div>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl bg-muted/50 text-muted-foreground ${social.color} transition-all duration-300 hover:scale-110`}
                        aria-label={social.label}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About Me</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-6">
                Crafting Digital <span className="gradient-text">Experiences</span>
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm a passionate developer with a love for creating beautiful, functional, and user-friendly applications. 
                My journey in tech started with curiosity and has evolved into a deep commitment to building solutions that make a difference.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                or sharing knowledge with the developer community. I believe in continuous learning and pushing boundaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SkillsGrid />

      {/* Education Timeline */}
      <section id="education" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Education</h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              My Academic <span className="gradient-text">Journey</span>
            </h3>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent transform md:-translate-x-1/2" />

            {educationData.map((edu, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 ring-4 ring-background shadow-lg shadow-primary/50" />

                {/* Content Card */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="glass-card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      <span className="text-primary font-semibold">{edu.year}</span>
                    </div>
                    <h4 className={`text-xl font-bold mb-2 ${index < 2 ? 'gradient-text' : ''}`}>{edu.degree}</h4>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    {edu.description && (
                      <p className="text-muted-foreground mt-3">{edu.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Plans Section */}
      <section id="plans" className="py-24 px-4 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Future Plans</h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              Where I'm <span className="gradient-text">Heading</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {futurePlansData.map((plan, index) => (
              <div
                key={index}
                className="glass-card p-8 text-center group hover:scale-105 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                    {plan.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4">{plan.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{plan.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Contact</h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              Let's <span className="gradient-text">Connect</span>
            </h3>
            <p className="text-muted-foreground mt-4 text-lg">
              Have a project in mind or just want to say hi? I'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Social Links */}
            <div className="glass-card p-8">
              <h4 className="text-xl font-bold mb-6">Find Me Online</h4>
              <div className="space-y-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all duration-300 group"
                  >
                    <span className={`text-muted-foreground group-hover:text-primary transition-colors ${social.color}`}>
                      {social.icon}
                    </span>
                    <span className="font-medium">{social.label}</span>
                    <ExternalLink className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-foreground transition-colors" />
                  </a>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">Your City, Country</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card p-8">
              <h4 className="text-xl font-bold mb-6">Send a Message</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300 resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <Button variant="hero" size="lg" className="w-full">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            Designed & Built with <span className="text-accent">♥</span> by{" "}
            <span className="gradient-text font-semibold">Your Name</span>
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
