"use client"

import { useEffect, useRef, useState } from "react"
import { portfolioData } from "@/lib/portfolio-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  ExternalLink,
  ArrowDown,
  Terminal,
  Database,
  Cloud,
  Cpu,
  Globe,
  Zap,
  Award,
  MapPin,
  GraduationCap,
  Briefcase,
  Users,
  Pause,
  Play,
  Download,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Interactive infrastructure node field.
function GalaxyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const handleMouseMove = (e: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - bounds.left, y: e.clientY - bounds.top }
    }
    window.addEventListener("mousemove", handleMouseMove)

    // Create nodes representing tech skills
    const nodes: Array<{
      x: number
      y: number
      z: number
      vx: number
      vy: number
      size: number
      color: string
      label: string
      category: string
    }> = []

    const categories = [
      { name: "DevOps", color: "rgba(56, 189, 248, 0.8)", skills: ["Docker", "CI/CD", "GitHub Actions", "Linux"] },
      { name: "Cloud study", color: "rgba(168, 85, 247, 0.8)", skills: ["AWS study", "Terraform study", "Vertex AI"] },
      { name: "Backend", color: "rgba(34, 197, 94, 0.8)", skills: ["Python", "FastAPI", "PostgreSQL"] },
      { name: "AI", color: "rgba(251, 191, 36, 0.8)", skills: ["Gemini", "OpenAI", "pgvector"] },
    ]

    categories.forEach((cat, catIndex) => {
      const angle = (catIndex / categories.length) * Math.PI * 2
      const radius = Math.min(200 + Math.random() * 100, canvas.width * 0.35, canvas.height * 0.35)
      
      cat.skills.forEach((skill, skillIndex) => {
        const skillAngle = angle + (skillIndex - cat.skills.length / 2) * 0.3
        nodes.push({
          x: canvas.width / 2 + Math.cos(skillAngle) * radius,
          y: canvas.height / 2 + Math.sin(skillAngle) * radius,
          z: Math.random() * 200 - 100,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: 4 + Math.random() * 4,
          color: cat.color,
          label: skill,
          category: cat.name,
        })
      })
    })

    // Add connecting particles
    const particles: Array<{ x: number; y: number; vx: number; vy: number; life: number }> = []
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        life: Math.random(),
      })
    }

    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 30, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw connections between nodes
      ctx.strokeStyle = "rgba(56, 189, 248, 0.1)"
      ctx.lineWidth = 0.5
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach(other => {
          const dist = Math.hypot(node.x - other.x, node.y - other.y)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.globalAlpha = 1 - dist / 150
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        })
      })

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.002
        
        if (p.life <= 0 || p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          p.x = Math.random() * canvas.width
          p.y = Math.random() * canvas.height
          p.life = 1
        }
        
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(56, 189, 248, ${p.life * 0.3})`
        ctx.fill()
      })

      // Update and draw nodes with mouse interaction
      nodes.forEach(node => {
        // Mouse repulsion
        const dx = node.x - mouseRef.current.x
        const dy = node.y - mouseRef.current.y
        const dist = Math.hypot(dx, dy)
        if (dist > 0 && dist < 150) {
          node.vx += dx / dist * 0.5
          node.vy += dy / dist * 0.5
        }

        // Update position with gentle drift
        node.x += node.vx
        node.y += node.vy
        node.vx *= 0.99
        node.vy *= 0.99

        // Keep in bounds
        if (node.x < 100) node.vx += 0.1
        if (node.x > canvas.width - 100) node.vx -= 0.1
        if (node.y < 100) node.vy += 0.1
        if (node.y > canvas.height - 100) node.vy -= 0.1

        // Draw glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.size * 4)
        gradient.addColorStop(0, node.color)
        gradient.addColorStop(1, "transparent")
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Draw node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()
      })

    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = true
    const frame = () => {
      if (visible && !document.hidden) animate()
      if (visible && !document.hidden && !motion.matches) animationRef.current = requestAnimationFrame(frame)
    }
    const restart = () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
      frame()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })
    observer.observe(canvas)
    motion.addEventListener("change", restart)
    document.addEventListener("visibilitychange", restart)
    frame()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      observer.disconnect()
      motion.removeEventListener("change", restart)
      document.removeEventListener("visibilitychange", restart)
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      aria-hidden="true"
      className="absolute inset-0 w-full h-full"
      style={{ background: "linear-gradient(135deg, #0a0a1e 0%, #0f0f2d 50%, #0a0a1e 100%)" }}
    />
  )
}

function ProofDeck() {
  const [activeProof, setActiveProof] = useState(0)
  const [paused, setPaused] = useState(false)
  const currentProof = portfolioData.heroProof[activeProof]

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (paused) return
    const interval = setInterval(() => {
      if (!document.hidden && !motion.matches) {
        setActiveProof((index) => (index + 1) % portfolioData.heroProof.length)
      }
    }, 4500)

    return () => clearInterval(interval)
  }, [paused])

  return (
    <aside aria-label="Profile and achievements slideshow" className="mx-auto w-full max-w-sm">
      <div className="glass relative overflow-hidden rounded-2xl border border-primary/25 p-3 shadow-2xl shadow-primary/10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
          {portfolioData.heroProof.map((proof, index) => (
            <img
              key={proof.image}
              src={proof.image}
              alt={proof.title}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-all duration-700",
                index === activeProof ? "scale-100 opacity-100" : "scale-105 opacity-0",
                proof.label === "Profile" ? "object-[50%_32%]" : "object-center",
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent" />
          <div className="absolute left-4 top-4 rounded-full border border-primary/30 bg-background/65 px-3 py-1 text-xs font-mono uppercase tracking-widest text-primary backdrop-blur">
            {currentProof.label}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
            <p className="mb-2 text-lg font-semibold text-foreground">{currentProof.title}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{currentProof.description}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="font-mono text-xs text-muted-foreground">
            PROOF {String(activeProof + 1).padStart(2, "0")} / {String(portfolioData.heroProof.length).padStart(2, "0")}
          </div>
          <div className="flex items-center" aria-label="Hero proof deck navigation">
            {portfolioData.heroProof.map((proof, index) => (
              <button
                key={proof.image}
                type="button"
                aria-label={`Show ${proof.title}`}
                aria-current={index === activeProof}
                onClick={() => setActiveProof(index)}
                className="flex h-10 w-8 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className={cn("h-2 rounded-full transition-all", index === activeProof ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-primary/70")} />
              </button>
            ))}
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} title={paused ? "Play slideshow" : "Pause slideshow"} className="flex h-10 w-8 items-center justify-center rounded text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}

// Hero Section
function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const fullText = "Building intelligent systems that scale."
  
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedText(fullText)
      return
    }
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden">
      <GalaxyCanvas />
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
      
      <div className="relative z-10 flex min-h-screen w-full items-center px-6 py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 max-w-4xl text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Available for opportunities</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-balance">
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
            {portfolioData.name}
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-4">
          {portfolioData.title}
        </p>
        
        <p aria-label={fullText} className="min-h-14 text-lg md:text-xl text-foreground/80 mb-8 font-mono">
          <span aria-hidden="true">
          <span className="text-primary">{">"}</span> {typedText}
          <span className="animate-pulse">▋</span>
          </span>
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8 lg:justify-start">
          <Button size="lg" className="glow-cyan" asChild>
            <a href="#projects">
              <Zap className="w-4 h-4 mr-2" />
              View Projects
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" asChild>
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" asChild>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" asChild>
            <a href={portfolioData.resume} target="_blank" rel="noopener noreferrer">
              <FileText className="w-4 h-4 mr-2" />
              Resume
            </a>
          </Button>
          <Button size="lg" variant="outline" className="h-11 w-11 p-0 border-primary/50 hover:bg-primary/10" asChild>
            <a href={portfolioData.resume} download="Great-Anthony_Umukoro_Resume.pdf" aria-label="Download resume PDF" title="Download resume PDF">
              <Download className="w-4 h-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-accent/50 hover:bg-accent/10" asChild>
            <a href="#contact">
              <Mail className="w-4 h-4 mr-2" />
              Contact
            </a>
          </Button>
        </div>

            <a 
              href="#about"
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>Explore</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>

          <div className="w-full lg:justify-self-end">
            <ProofDeck />
          </div>
        </div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">About</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              DevOps-oriented developer building systems that{" "}
              <span className="text-primary">connect and scale</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {portfolioData.summary}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{portfolioData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span>{portfolioData.education.school}</span>
              </div>
            </div>
          </div>
          
          <div className="glass border border-border rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="relative space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Terminal className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Backend & APIs</h4>
                  <p className="text-sm text-muted-foreground">FastAPI, REST, WebSockets</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Cloud className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold">Cloud & DevOps</h4>
                  <p className="text-sm text-muted-foreground">Docker, Compose, GitHub Actions</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-chart-3/20 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <h4 className="font-semibold">AI Systems</h4>
                  <p className="text-sm text-muted-foreground">Gemini, Agents, Vector Search</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-chart-4/20 flex items-center justify-center">
                  <Database className="w-6 h-6 text-chart-4" />
                </div>
                <div>
                  <h4 className="font-semibold">Databases</h4>
                  <p className="text-sm text-muted-foreground">PostgreSQL, Redis, pgvector</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Skills Section with Interactive Clusters
function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Tech Stack</h2>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold mb-12">
          Technologies I work with
        </h3>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolioData.skillCategories.map((category) => (
            <div
              key={category.name}
              className={cn(
                "group p-6 rounded-2xl border transition-all duration-300 cursor-pointer",
                "hover:scale-105 hover:shadow-lg",
                activeCategory === category.name
                  ? "bg-primary/10 border-primary/50 glow-cyan"
                  : "glass border-border hover:border-primary/30"
              )}
              onMouseEnter={() => setActiveCategory(category.name)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  category.color === "cyan" && "bg-primary",
                  category.color === "purple" && "bg-accent",
                  category.color === "green" && "bg-chart-3",
                  category.color === "amber" && "bg-chart-4",
                )} />
                {category.name}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill}
                    variant="secondary"
                    className="text-xs transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section
function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Featured Projects</h2>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold mb-12">
          Technical proof of concept
        </h3>
        
        <div className="space-y-8">
          {portfolioData.projects.map((project, index) => (
            <div
              key={project.name}
              className={cn(
                "group relative rounded-3xl border transition-all duration-500",
                "glass border-border hover:border-primary/30",
                "overflow-hidden"
              )}
            >
              {/* Gradient background */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                project.color === "cyan" && "bg-gradient-to-br from-primary/10 to-transparent",
                project.color === "green" && "bg-gradient-to-br from-chart-3/10 to-transparent",
                project.color === "purple" && "bg-gradient-to-br from-accent/10 to-transparent",
                project.color === "amber" && "bg-gradient-to-br from-chart-4/10 to-transparent",
              )} />
              
              <div className="relative p-6 sm:p-8 md:p-10">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h4 className="text-2xl font-bold">{project.name}</h4>
                          {project.award && (
                            <Badge className="max-w-full whitespace-normal bg-chart-4/20 text-chart-4 border-chart-4/30">
                              <Award className="w-3 h-3 mr-1" />
                              {project.award}
                            </Badge>
                          )}
                        </div>
                        <p className="text-primary font-medium">{project.tagline}</p>
                      </div>
                      <span aria-hidden="true" className="hidden shrink-0 text-6xl font-bold text-muted/20 sm:block">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mb-3 text-sm font-mono text-primary/80">{project.role}</p>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {project.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <span className="text-primary mt-1">▸</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-border">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    {project.repo && (
                      <Button asChild variant="outline" className="mt-6 border-primary/40 hover:bg-primary/10">
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} code on GitHub`}>
                          <Github className="w-4 h-4" />
                          View Code
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                  
                  {/* Visual representation */}
                  <div className="lg:w-80 flex items-center justify-center">
                    <div className={cn(
                      "w-full aspect-square max-w-64 rounded-2xl relative overflow-hidden",
                      "bg-gradient-to-br border border-border",
                      project.color === "cyan" && "from-primary/20 to-primary/5",
                      project.color === "green" && "from-chart-3/20 to-chart-3/5",
                      project.color === "purple" && "from-accent/20 to-accent/5",
                      project.color === "amber" && "from-chart-4/20 to-chart-4/5",
                    )}>
                      {/* Animated nodes for visual effect */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-32 h-32">
                          <div className={cn(
                            "absolute inset-0 rounded-full animate-pulse",
                            project.color === "cyan" && "bg-primary/30",
                            project.color === "green" && "bg-chart-3/30",
                            project.color === "purple" && "bg-accent/30",
                            project.color === "amber" && "bg-chart-4/30",
                          )} />
                          <div className="absolute inset-4 rounded-full bg-card flex items-center justify-center">
                            <span className="text-3xl font-bold text-foreground/80">{project.name.charAt(0)}</span>
                          </div>
                          {/* Orbiting dots */}
                          {[0, 1, 2].map((i) => (
                            <div 
                              key={i}
                              className="absolute w-3 h-3 rounded-full bg-primary animate-orbit"
                              style={{ 
                                animationDelay: `${i * -6.67}s`,
                                transformOrigin: "64px 64px",
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function ExperienceSection() {
  const leadership = portfolioData.experience.filter(e => e.type === "leadership")
  const work = portfolioData.experience.filter(e => e.type === "work")
  
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Experience</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Users className="w-6 h-6 text-primary" />
              Leadership
            </h3>
            <div className="space-y-4">
              {leadership.map((exp) => (
                <div 
                  key={exp.role}
                  className="p-6 rounded-xl glass border border-border hover:border-primary/30 transition-all"
                >
                  <h4 className="font-semibold mb-1">{exp.role}</h4>
                  <p className="text-primary text-sm">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.location}</p>
                  <p className="mt-2 text-xs font-mono text-primary/80">{exp.dates}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" />
              Work Experience
            </h3>
            <div className="space-y-4">
              {work.map((exp) => (
                <div 
                  key={exp.role}
                  className="p-6 rounded-xl glass border border-border hover:border-primary/30 transition-all"
                >
                  <h4 className="font-semibold mb-1">{exp.role}</h4>
                  <p className="text-primary text-sm">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.location}</p>
                  <p className="mt-2 text-xs font-mono text-primary/80">{exp.dates}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Education Section
function EducationSection() {
  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Education</h2>
        </div>
        
        <div className="glass border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{portfolioData.education.school}</h3>
                <p className="text-lg text-muted-foreground mb-2">{portfolioData.education.degree}</p>
                <p className="text-primary">{portfolioData.education.graduation}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {portfolioData.education.honors.map((honor) => (
                <Badge key={honor} className="bg-primary/20 text-primary border-primary/30">
                  {honor}
                </Badge>
              ))}
            </div>
          </div>
          <div className="relative mt-8 border-t border-border pt-6">
            <p className="mb-3 text-sm font-mono text-primary">Relevant coursework</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{portfolioData.education.coursework.join(" / ")}</p>
            <h4 className="mt-6 mb-3 text-sm font-mono text-primary">Certifications in progress</h4>
            <ul className="space-y-3">
              {portfolioData.certifications.map((certification) => (
                <li key={certification.name} className="flex flex-wrap items-center gap-2 text-sm">
                  <span>{certification.name}</span>
                  <Badge variant="outline" className="text-muted-foreground">{certification.status}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Contact</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>
        
        <h3 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
          {"Let's"} build something{" "}
          <span className="text-primary">extraordinary</span>
        </h3>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Open to DevOps, software engineering, and AI systems roles. 
          Available for internships, collaborations, and technical opportunities.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button size="lg" className="glow-cyan" asChild>
            <a href={`mailto:${portfolioData.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              Email Me
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </Button>
        </div>
        
        <a 
          href={portfolioData.resume}
          download="Great-Anthony_Umukoro_Resume.pdf"
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          <FileText className="w-4 h-4" />
          Download Resume
        </a>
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
          © {new Date().getFullYear()} {portfolioData.name}. Built with Next.js.
        </p>
        
        <div className="flex items-center gap-4">
          <a 
            href={portfolioData.github} 
            aria-label="GitHub profile"
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href={portfolioData.linkedin} 
            aria-label="LinkedIn profile"
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a 
            href={`mailto:${portfolioData.email}`}
            aria-label="Email Great-Anthony"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

// Main Variant A Component
export function InfrastructureGalaxy() {
  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
