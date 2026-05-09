"use client"

import { useEffect, useRef, useState } from "react"
import { portfolioData } from "@/lib/portfolio-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  MapPin,
  Calendar,
  Award,
  ExternalLink,
  GraduationCap,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Minimal geometric animation
function GeometricBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)
    
    // Create subtle floating shapes
    const shapes: Array<{
      x: number
      y: number
      size: number
      rotation: number
      rotationSpeed: number
      opacity: number
    }> = []
    
    for (let i = 0; i < 5; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 100 + Math.random() * 200,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.002,
        opacity: 0.03 + Math.random() * 0.02,
      })
    }
    
    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 25, 1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      shapes.forEach(shape => {
        shape.rotation += shape.rotationSpeed
        
        ctx.save()
        ctx.translate(shape.x, shape.y)
        ctx.rotate(shape.rotation)
        
        ctx.strokeStyle = `rgba(56, 189, 248, ${shape.opacity})`
        ctx.lineWidth = 1
        
        // Draw hexagon
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i
          const x = Math.cos(angle) * shape.size
          const y = Math.sin(angle) * shape.size
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.stroke()
        
        ctx.restore()
      })
      
      requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => window.removeEventListener("resize", resize)
  }, [])
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none"
    />
  )
}

// Navigation
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="font-bold text-lg">
          GA<span className="text-primary">.</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#work" className="text-muted-foreground hover:text-foreground transition-colors">Work</a>
          <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">Experience</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href={portfolioData.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href={portfolioData.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </nav>
  )
}

// Hero Section - Clean and Editorial
function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      <GeometricBackground />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-8">
          <span className="text-sm text-primary font-mono">DevOps • AI Systems • Backend</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.9]">
          <span className="block">Great-Anthony</span>
          <span className="block text-muted-foreground">Umukoro</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Building backend and full-stack systems that connect APIs, databases, containers, and CI/CD workflows.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="group" asChild>
            <a href="#work">
              View Work
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={`mailto:${portfolioData.email}`}>
              Get in Touch
            </a>
          </Button>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-sm text-primary font-mono mb-4 block">01 / About</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              I build systems that are reliable, scalable, and intelligent.
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {portfolioData.summary}
            </p>
            
            <div className="pt-6 border-t border-border">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="text-sm text-muted-foreground">Location</span>
                  <p className="font-medium flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    {portfolioData.location}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Education</span>
                  <p className="font-medium mt-1">{portfolioData.education.school}</p>
                </div>
              </div>
            </div>
            
            <div className="pt-6 border-t border-border">
              <span className="text-sm text-muted-foreground mb-4 block">Core Focus</span>
              <div className="flex flex-wrap gap-2">
                {["DevOps", "Backend", "AI Systems", "Cloud", "CI/CD"].map((skill) => (
                  <Badge key={skill} variant="outline" className="px-4 py-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Tech Stack Section
function TechSection() {
  return (
    <section className="py-24 px-6 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <span className="text-sm text-primary font-mono mb-8 block">Technologies</span>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C++"] },
            { title: "Backend & APIs", items: ["FastAPI", "REST APIs", "WebSockets", "SQLAlchemy", "Pydantic"] },
            { title: "DevOps & Cloud", items: ["Docker", "GitHub Actions", "AWS", "GCP", "Vercel", "Linux"] },
            { title: "AI & Data", items: ["Gemini", "OpenAI", "pgvector", "Pinecone", "PostgreSQL", "Redis"] },
          ].map((category) => (
            <div key={category.title}>
              <h3 className="font-semibold mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.items.map((item) => (
                  <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section - Editorial Layout
function ProjectsSection() {
  return (
    <section id="work" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-sm text-primary font-mono mb-4 block">02 / Work</span>
            <h2 className="text-4xl md:text-5xl font-bold">Selected Projects</h2>
          </div>
          <a 
            href={portfolioData.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            View all on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="space-y-24">
          {portfolioData.projects.map((project, index) => (
            <article 
              key={project.name}
              className="group"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Project Info */}
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl font-bold text-muted/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.award && (
                      <Badge className="bg-chart-4/10 text-chart-4 border-chart-4/20">
                        <Award className="w-3 h-3 mr-1" />
                        {project.award}
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">{project.name}</h3>
                  <p className="text-primary text-lg mb-6">{project.tagline}</p>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 text-sm border border-border rounded-full text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Project Features Card */}
                <div className={cn(
                  "bg-card/50 border border-border rounded-2xl p-8",
                  index % 2 === 1 && "lg:order-1"
                )}>
                  <h4 className="text-sm font-mono text-muted-foreground mb-6 uppercase tracking-wider">
                    Key Features
                  </h4>
                  <ul className="space-y-4">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ChevronRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {index < portfolioData.projects.length - 1 && (
                <Separator className="mt-24" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function ExperienceSection() {
  return (
    <section id="experience" className="py-32 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <span className="text-sm text-primary font-mono mb-4 block">03 / Experience</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Background</h2>
        
        <div className="grid md:grid-cols-2 gap-16">
          {/* Leadership */}
          <div>
            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2">
              <span className="w-8 h-px bg-primary" />
              Leadership
            </h3>
            <div className="space-y-8">
              {portfolioData.experience.filter(e => e.type === "leadership").map((exp) => (
                <div key={exp.role} className="group">
                  <h4 className="font-medium mb-1 group-hover:text-primary transition-colors">
                    {exp.role}
                  </h4>
                  <p className="text-muted-foreground text-sm">{exp.company}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Work */}
          <div>
            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2">
              <span className="w-8 h-px bg-primary" />
              Work
            </h3>
            <div className="space-y-8">
              {portfolioData.experience.filter(e => e.type === "work").map((exp) => (
                <div key={exp.role} className="group">
                  <h4 className="font-medium mb-1 group-hover:text-primary transition-colors">
                    {exp.role}
                  </h4>
                  <p className="text-muted-foreground text-sm">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Education */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-xl font-semibold mb-8 flex items-center gap-2">
            <span className="w-8 h-px bg-primary" />
            Education
          </h3>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h4 className="text-xl font-medium">{portfolioData.education.school}</h4>
              </div>
              <p className="text-muted-foreground">{portfolioData.education.degree}</p>
              <p className="text-sm text-primary flex items-center gap-2 mt-2">
                <Calendar className="w-4 h-4" />
                {portfolioData.education.graduation}
              </p>
            </div>
            <div className="flex gap-2">
              {portfolioData.education.honors.map((honor) => (
                <Badge key={honor} variant="outline">
                  {honor}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-sm text-primary font-mono mb-4 block">04 / Contact</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-8 text-balance">
          {"Let's"} work together
        </h2>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Open to DevOps, backend engineering, AI systems, and technical leadership opportunities.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button size="lg" className="w-full sm:w-auto group" asChild>
            <a href={`mailto:${portfolioData.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              {portfolioData.email}
              <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Button>
        </div>
        
        <div className="flex items-center justify-center gap-8">
          <a 
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a 
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-5 h-5" />
            <span>LinkedIn</span>
          </a>
          <a 
            href="#"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <FileText className="w-5 h-5" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {portfolioData.name}
        </p>
        
        <p className="text-sm text-muted-foreground">
          Designed & Built with precision
        </p>
      </div>
    </footer>
  )
}

// Main Variant C Component
export function CyberneticMinimal() {
  return (
    <div className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <TechSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
