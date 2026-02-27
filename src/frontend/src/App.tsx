import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useActor } from "./hooks/useActor";
import {
  Menu,
  X,
  ArrowRight,
  ExternalLink,
  Github,
  Linkedin,
  Dribbble,
  Mail,
  MapPin,
  Phone,
  ChevronDown,
  Code2,
  Layout,
  Figma,
  Smartphone,
  Palette,
  Layers,
  Globe,
  Loader2,
} from "lucide-react";

// ============================================================
// TYPES
// ============================================================

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
}

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
  category: string;
}

interface TimelineItem {
  months: string;
  title: string;
  description: string;
  highlights: string[];
}

interface Stat {
  value: string;
  label: string;
}

// ============================================================
// DATA
// ============================================================

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "ShopEasy — E-Commerce Platform",
    description:
      "A full-featured online store inspired by Shopify with product catalog, cart, and checkout flow.",
    image: "/assets/generated/project-ecommerce.dim_800x500.jpg",
    tags: ["HTML", "CSS", "JavaScript", "E-Commerce"],
    category: "E-Commerce",
  },
  {
    id: 2,
    title: "CloudFlow — SaaS Dashboard",
    description:
      "Modern SaaS landing page with dark theme, feature highlights, and pricing section.",
    image: "/assets/generated/project-saas.dim_800x500.jpg",
    tags: ["React", "Tailwind CSS", "UI/UX"],
    category: "SaaS",
  },
  {
    id: 3,
    title: "La Bella — Restaurant Website",
    description:
      "Elegant restaurant site with online reservation, menu showcase, and warm ambiance.",
    image: "/assets/generated/project-restaurant.dim_800x500.jpg",
    tags: ["HTML", "CSS", "Figma"],
    category: "Restaurant",
  },
  {
    id: 4,
    title: "WanderWorld — Travel Agency",
    description:
      "Vibrant travel website with destination browsing, tour packages, and booking system.",
    image: "/assets/generated/project-travel.dim_800x500.jpg",
    tags: ["JavaScript", "CSS", "Adobe XD"],
    category: "Travel",
  },
  {
    id: 5,
    title: "Inkwell — Creative Blog",
    description:
      "Minimal personal blog with editorial design, category system, and newsletter signup.",
    image: "/assets/generated/project-blog.dim_800x500.jpg",
    tags: ["React", "Tailwind CSS", "UI/UX"],
    category: "Blog",
  },
];

const SKILLS: Skill[] = [
  { name: "HTML5", icon: <Code2 size={20} />, level: 90, category: "Code" },
  { name: "CSS3", icon: <Palette size={20} />, level: 88, category: "Code" },
  {
    name: "JavaScript",
    icon: <Code2 size={20} />,
    level: 72,
    category: "Code",
  },
  { name: "React", icon: <Layers size={20} />, level: 65, category: "Code" },
  { name: "Figma", icon: <Figma size={20} />, level: 85, category: "Design" },
  {
    name: "Adobe XD",
    icon: <Layout size={20} />,
    level: 78,
    category: "Design",
  },
  {
    name: "Responsive Design",
    icon: <Smartphone size={20} />,
    level: 92,
    category: "Design",
  },
  {
    name: "UI/UX Design",
    icon: <Palette size={20} />,
    level: 80,
    category: "Design",
  },
  {
    name: "Tailwind CSS",
    icon: <Layers size={20} />,
    level: 75,
    category: "Code",
  },
  {
    name: "Wireframing",
    icon: <Layout size={20} />,
    level: 82,
    category: "Design",
  },
  {
    name: "Web Performance",
    icon: <Globe size={20} />,
    level: 68,
    category: "Code",
  },
  { name: "Prototyping", icon: <Layers size={20} />, level: 76, category: "Design" },
];

const TIMELINE: TimelineItem[] = [
  {
    months: "Month 1–2",
    title: "Foundations",
    description: "Diving deep into the building blocks of the web",
    highlights: [
      "Mastered semantic HTML5 structure and accessibility",
      "Built complex layouts with CSS Flexbox and Grid",
      "Studied fundamental design principles and color theory",
      "Created first static websites from scratch",
    ],
  },
  {
    months: "Month 3–4",
    title: "Building Skills",
    description: "Expanding into interactivity and real-world projects",
    highlights: [
      "Learned JavaScript fundamentals and DOM manipulation",
      "Implemented responsive breakpoints across all devices",
      "Delivered first two freelance projects for local businesses",
      "Started using version control with Git and GitHub",
    ],
  },
  {
    months: "Month 5–6",
    title: "Design Tools",
    description: "Leveling up with industry-standard design software",
    highlights: [
      "Mastered Figma for UI design and component systems",
      "Completed Adobe XD certification course",
      "Learned UI/UX principles: hierarchy, contrast, spacing",
      "Created high-fidelity mockups and interactive prototypes",
    ],
  },
  {
    months: "Month 7–8",
    title: "Professional Projects",
    description: "Delivering polished, production-ready websites",
    highlights: [
      "Built 5 full-scale websites for real-world clients",
      "Adopted React and Tailwind CSS for modern workflows",
      "Implemented e-commerce, booking, and blog platforms",
      "Received 5-star feedback from all project clients",
    ],
  },
];

const STATS: Stat[] = [
  { value: "8", label: "Months Experience" },
  { value: "5+", label: "Projects Delivered" },
  { value: "3", label: "Design Tools" },
  { value: "100%", label: "Passion" },
];

const NAV_LINKS = ["Home", "About", "Skills", "Work", "Portfolio", "Contact"];

// ============================================================
// HOOK: Scroll-triggered section visibility
// ============================================================

function useSectionReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = document.querySelectorAll(".section-fade");
    elements.forEach((el) => { observer.observe(el); });

    return () => observer.disconnect();
  }, []);
}

// ============================================================
// COMPONENT: Navbar
// ============================================================

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Update active section
      const sections = NAV_LINKS.map((link) => link.toLowerCase());
      for (const sectionId of sections.reverse()) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(
              sectionId.charAt(0).toUpperCase() + sectionId.slice(1)
            );
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-glass border-b border-border backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="font-display font-bold text-xl tracking-tight flex items-center gap-1"
        >
          <span className="text-gradient-cyan">RK</span>
          <span className="text-foreground/80">.design</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => scrollTo(link)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeSection === link
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-200"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="bg-glass border-b border-border px-6 pb-6 pt-2 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => scrollTo(link)}
              className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ============================================================
// COMPONENT: Hero
// ============================================================

function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((q) => {
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(120, 200, 220, ${
              0.08 * (1 - dist / 140)
            })`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        });
      });

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120, 220, 240, ${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.18 0.04 210 / 0.6), transparent), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.2 0.05 280 / 0.4), transparent), oklch(0.09 0.006 265)",
      }}
    >
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.18 195 / 0.08), transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.22 280 / 0.1), transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Available for freelance projects
        </div>

        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 animate-fade-up delay-100">
          I Design{" "}
          <span className="text-gradient-cyan block sm:inline">Beautiful</span>{" "}
          <br className="hidden sm:block" />
          Web Experiences
        </h1>

        <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
          Randeep Kumar Jha{" "}
          <span className="text-foreground/60 mx-2">·</span>
          Web Designer · 8 Months of Crafting Digital Stories{" "}
          <span className="text-foreground/60 mx-2">·</span>
          Turning Ideas into Pixel-Perfect Reality
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
          <button
            type="button"
            onClick={() => {
              document
                .getElementById("portfolio")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-primary-foreground transition-all duration-300"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
              boxShadow: "0 0 30px oklch(0.78 0.18 195 / 0.3)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 50px oklch(0.78 0.18 195 / 0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 30px oklch(0.78 0.18 195 / 0.3)";
            }}
          >
            View My Work
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold border border-border text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            Contact Me
          </button>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50 text-xs animate-bounce">
          <span>scroll</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: About
// ============================================================

function AboutSection() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section header */}
        <div className="section-fade text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 block">
            About Me
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            The Designer Behind the Work
          </h2>
        </div>

        <div className="section-fade grid md:grid-cols-2 gap-16 items-center">
          {/* Avatar Column */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse-glow"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.78 0.18 195 / 0.2), transparent 70%)",
                  transform: "scale(1.3)",
                }}
              />
              {/* Avatar circle */}
              <div
                className="relative w-72 h-72 rounded-full overflow-hidden border-2"
                style={{
                  borderColor: "oklch(0.78 0.18 195 / 0.4)",
                  boxShadow:
                    "0 0 60px oklch(0.78 0.18 195 / 0.2), inset 0 0 40px oklch(0.78 0.18 195 / 0.05)",
                }}
              >
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, oklch(0.25 0.06 250), oklch(0.15 0.04 270))",
                  }}
                >
                  {/* Stylized avatar illustration */}
                  <svg
                    viewBox="0 0 200 200"
                    className="w-48 h-48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Randeep Kumar Jha designer avatar"
                    role="img"
                  >
                    <circle
                      cx="100"
                      cy="75"
                      r="35"
                      fill="oklch(0.55 0.1 220)"
                    />
                    <ellipse
                      cx="100"
                      cy="165"
                      rx="55"
                      ry="45"
                      fill="oklch(0.45 0.09 225)"
                    />
                    <circle
                      cx="100"
                      cy="75"
                      r="30"
                      fill="oklch(0.65 0.08 40)"
                    />
                    <circle
                      cx="92"
                      cy="73"
                      r="4"
                      fill="oklch(0.15 0.02 265)"
                    />
                    <circle
                      cx="108"
                      cy="73"
                      r="4"
                      fill="oklch(0.15 0.02 265)"
                    />
                    <path
                      d="M 92 85 Q 100 92 108 85"
                      stroke="oklch(0.15 0.02 265)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-sm font-semibold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
                  color: "oklch(0.09 0.006 265)",
                  boxShadow: "0 8px 24px oklch(0.78 0.18 195 / 0.4)",
                }}
              >
                Web Designer ✦
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div className="space-y-6">
            <h3 className="font-heading font-bold text-3xl text-foreground">
              Hi, I'm Randeep —{" "}
              <span className="text-gradient-cyan">
                crafting the web one pixel at a time.
              </span>
            </h3>

            <p className="text-muted-foreground leading-relaxed text-lg">
              Over the past 8 months, I've immersed myself in the art and
              science of web design. From writing my first line of HTML to
              delivering production-ready websites for real clients, every
              project has sharpened my eye for detail and deepened my
              understanding of user experience.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I believe that great design is invisible — it just works. My
              approach combines clean visual hierarchy, thoughtful typography,
              and performance-first code to create digital experiences that
              people genuinely enjoy using.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "User-Centered Design",
                "Clean Code",
                "Pixel Perfect",
                "Fast Learner",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm font-medium border"
                  style={{
                    borderColor: "oklch(0.78 0.18 195 / 0.3)",
                    color: "oklch(0.78 0.18 195)",
                    background: "oklch(0.78 0.18 195 / 0.08)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="section-fade grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="relative p-6 rounded-2xl text-center overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.15 0.01 265 / 0.8), oklch(0.12 0.008 265 / 0.8))",
                border: "1px solid oklch(0.78 0.18 195 / 0.15)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, oklch(0.78 0.18 195 / 0.06), transparent 70%)",
                }}
              />
              <div
                className="font-display text-4xl font-black mb-1"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Skills
// ============================================================

function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative">
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 60% at 0% 50%, oklch(0.55 0.22 280 / 0.04), transparent)",
        }}
      />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="section-fade text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 block">
            What I Know
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A growing toolkit built through 8 months of dedicated learning and
            real-world application.
          </p>
        </div>

        <div className="section-fade grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  skill,
  index,
}: {
  skill: Skill;
  index: number;
}) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), index * 80);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  const levelLabel =
    skill.level >= 85
      ? "Expert"
      : skill.level >= 70
        ? "Advanced"
        : "Intermediate";

  return (
    <article
      ref={ref}
      className="group p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 cursor-default skill-card"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.14 0.01 265 / 0.9), oklch(0.11 0.007 265 / 0.9))",
        borderColor: "oklch(0.25 0.012 265)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "oklch(0.78 0.18 195 / 0.12)",
              color: "oklch(0.78 0.18 195)",
            }}
          >
            {skill.icon}
          </div>
          <div>
            <div className="font-heading font-semibold text-foreground text-sm">
              {skill.name}
            </div>
            <div className="text-xs text-muted-foreground">{skill.category}</div>
          </div>
        </div>
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{
            background: "oklch(0.78 0.18 195 / 0.15)",
            color: "oklch(0.78 0.18 195)",
          }}
        >
          {levelLabel}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "oklch(0.2 0.01 265)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${skill.level}%` : "0%",
            background:
              "linear-gradient(90deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
            boxShadow: "0 0 8px oklch(0.78 0.18 195 / 0.5)",
          }}
        />
      </div>
      <div className="text-xs text-muted-foreground mt-1.5 text-right">
        {skill.level}%
      </div>
    </article>
  );
}

// ============================================================
// COMPONENT: Work Experience Timeline
// ============================================================

function WorkSection() {
  return (
    <section id="work" className="py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 100% 50%, oklch(0.78 0.18 195 / 0.04), transparent)",
        }}
      />

      <div className="container mx-auto px-6 max-w-4xl">
        <div className="section-fade text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 block">
            My Journey
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            8 Months of Growth
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every month brought new skills, new challenges, and new victories on
            the path to becoming a professional web designer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.78 0.18 195 / 0.5) 10%, oklch(0.78 0.18 195 / 0.5) 90%, transparent)",
            }}
          />

          <div className="space-y-12">
            {TIMELINE.map((item, index) => (
              <TimelineCard key={item.months} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`section-fade relative flex ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } items-start gap-8`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-6 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-6">
        <div
          className="w-full h-full rounded-full border-2 animate-pulse-glow"
          style={{
            borderColor: "oklch(0.78 0.18 195)",
            background:
              "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
            boxShadow: "0 0 12px oklch(0.78 0.18 195 / 0.6)",
          }}
        />
      </div>

      {/* Month badge - mobile */}
      <div
        className="md:hidden ml-14 px-3 py-1 rounded-full text-sm font-bold"
        style={{
          background: "oklch(0.78 0.18 195 / 0.15)",
          color: "oklch(0.78 0.18 195)",
        }}
      >
        {item.months}
      </div>

      {/* Spacer for desktop layout */}
      <div className="hidden md:block w-1/2" />

      {/* Card */}
      <div
        className="ml-14 md:ml-0 md:w-1/2 p-6 rounded-2xl border group hover:-translate-y-1 transition-all duration-300"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.012 265 / 0.9), oklch(0.11 0.008 265 / 0.9))",
          borderColor: "oklch(0.25 0.012 265)",
        }}
      >
        {/* Month badge - desktop */}
        <div
          className="hidden md:inline-flex mb-3 px-3 py-1 rounded-full text-sm font-bold"
          style={{
            background: "oklch(0.78 0.18 195 / 0.15)",
            color: "oklch(0.78 0.18 195)",
          }}
        >
          {item.months}
        </div>

        <h3 className="font-heading text-xl font-bold text-foreground mb-1">
          {item.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4">{item.description}</p>

        <ul className="space-y-2">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "oklch(0.78 0.18 195)" }}
              />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============================================================
// COMPONENT: Portfolio
// ============================================================

function PortfolioSection() {
  return (
    <section id="portfolio" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, oklch(0.55 0.22 280 / 0.05), transparent)",
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="section-fade text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 block">
            Selected Works
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Projects That Matter
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Five real-world websites delivered in 8 months — from e-commerce to
            editorial, each one built with purpose.
          </p>
        </div>

        <div className="section-fade grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="section-fade grid sm:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto lg:max-w-none lg:grid-cols-2">
          {PROJECTS.slice(3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group relative rounded-2xl overflow-hidden border transition-all duration-400"
      style={{
        borderColor: "oklch(0.25 0.012 265)",
        background: "oklch(0.12 0.008 265)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-all duration-300"
          style={{
            background: hovered
              ? "oklch(0.09 0.006 265 / 0.85)"
              : "oklch(0.09 0.006 265 / 0)",
          }}
        >
          <button
            type="button"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(12px)",
              background:
                "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
              color: "oklch(0.09 0.006 265)",
              boxShadow: "0 8px 24px oklch(0.78 0.18 195 / 0.4)",
              pointerEvents: hovered ? "auto" : "none",
            }}
          >
            <ExternalLink size={16} />
            View Project
          </button>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className="px-2.5 py-1 rounded-lg text-xs font-semibold"
            style={{
              background: "oklch(0.09 0.006 265 / 0.8)",
              color: "oklch(0.78 0.18 195)",
              border: "1px solid oklch(0.78 0.18 195 / 0.3)",
              backdropFilter: "blur(8px)",
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-foreground mb-2 leading-tight">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-xs font-medium"
              style={{
                background: "oklch(0.78 0.18 195 / 0.1)",
                color: "oklch(0.78 0.18 195 / 0.9)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

// ============================================================
// COMPONENT: Contact
// ============================================================

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, setIsPending] = useState(false);
  const { actor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsPending(true);
    try {
      await actor?.submitForm(name.trim(), email.trim(), message.trim());
      toast.success("Message sent! I'll get back to you soon. ✉️");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.78 0.18 195 / 0.04), transparent)",
        }}
      />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="section-fade text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-3 block">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Let's Build Something Great
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's create something amazing together.
          </p>
        </div>

        <div className="section-fade grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Ready to collaborate?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a landing page, a full website, or a complete
                redesign, I'm here to help. I work closely with clients to
                understand their vision and deliver results that exceed
                expectations.
              </p>
            </div>

            <div className="space-y-4">
              <ContactInfoItem
                icon={<Mail size={20} />}
                label="Email"
                value="randeepxd1@gmail.com"
                href="mailto:randeepxd1@gmail.com"
              />
              <ContactInfoItem
                icon={<Phone size={20} />}
                label="Phone"
                value="+91 8108949889"
                href="tel:+918108949889"
              />
              <ContactInfoItem
                icon={<MapPin size={20} />}
                label="Location"
                value="Available Worldwide · Remote"
              />
            </div>

            {/* Social links */}
            <div>
              <p className="text-sm text-muted-foreground mb-3 font-medium">
                Find me on
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <Github size={18} />, label: "GitHub", href: "#" },
                  {
                    icon: <Linkedin size={18} />,
                    label: "LinkedIn",
                    href: "#",
                  },
                  {
                    icon: <Dribbble size={18} />,
                    label: "Dribbble",
                    href: "#",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200"
                    style={{ borderColor: "oklch(0.25 0.012 265)" }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl border space-y-5"
            style={{
              background: "oklch(0.13 0.008 265 / 0.8)",
              borderColor: "oklch(0.25 0.012 265)",
            }}
          >
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="text-sm font-medium text-foreground/80"
              >
                Your Name
              </label>
              <Input
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="bg-background/50 border-border focus:border-primary/50"
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="text-sm font-medium text-foreground/80"
              >
                Email Address
              </label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="bg-background/50 border-border focus:border-primary/50"
                disabled={isPending}
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="text-sm font-medium text-foreground/80"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
                rows={5}
                className="bg-background/50 border-border focus:border-primary/50 resize-none"
                disabled={isPending}
              />
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="w-full font-semibold py-6 text-primary-foreground transition-all duration-300"
              style={{
                background: isPending
                  ? "oklch(0.5 0.1 195)"
                  : "linear-gradient(135deg, oklch(0.78 0.18 195), oklch(0.65 0.2 210))",
                boxShadow: isPending
                  ? "none"
                  : "0 4px 20px oklch(0.78 0.18 195 / 0.3)",
              }}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: "oklch(0.78 0.18 195 / 0.1)",
          color: "oklch(0.78 0.18 195)",
        }}
      >
        {icon}
      </div>
      <div>
        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {label}
        </div>
        <div className="text-foreground font-medium">{value}</div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="hover:opacity-80 transition-opacity">
        {content}
      </a>
    );
  }
  return <div>{content}</div>;
}

// ============================================================
// COMPONENT: Footer
// ============================================================

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 border-t"
      style={{ borderColor: "oklch(0.2 0.01 265)" }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-xl mb-1">
              <span className="text-gradient-cyan">RK</span>
              <span className="text-foreground/70">.design</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Designing digital experiences with purpose.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() =>
                  document
                    .getElementById(link.toLowerCase())
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-primary transition-colors"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-3">
            {[
              { icon: <Github size={16} />, href: "#", label: "GitHub" },
              { icon: <Linkedin size={16} />, href: "#", label: "LinkedIn" },
              { icon: <Dribbble size={16} />, href: "#", label: "Dribbble" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground"
          style={{ borderColor: "oklch(0.18 0.008 265)" }}
        >
          <span>© {year} Randeep Kumar Jha. All rights reserved.</span>
          <span>
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// ROOT APP
// ============================================================

export default function App() {
  useSectionReveal();

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Toaster position="top-right" theme="dark" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
