"use client"

import { useEffect, useState } from "react"
import { portfolioData } from "@/lib/portfolio-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Terminal,
  Database,
  Cloud,
  Cpu,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Server,
  GitBranch,
  Container,
  Workflow,
  Gauge,
  Shield,
  Zap,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Users,
  MapPin,
  Award,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Simulated deployment/system status
const systemStatus = {
  deployments: { success: 47, failed: 2, pending: 1 },
  uptime: 99.9,
  containers: 12,
  pipelines: 8,
}

// Terminal Component
function TerminalWindow({ children, title = "terminal" }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card/50">
      <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-chart-5" />
          <div className="w-3 h-3 rounded-full bg-chart-4" />
          <div className="w-3 h-3 rounded-full bg-chart-3" />
        </div>
        <span className="text-xs text-muted-foreground font-mono ml-2">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm">
        {children}
      </div>
    </div>
  )
}

// Status Indicator
function StatusIndicator({ status }: { status: "success" | "error" | "pending" }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium",
      status === "success" && "bg-chart-3/20 text-chart-3",
      status === "error" && "bg-chart-5/20 text-chart-5",
      status === "pending" && "bg-chart-4/20 text-chart-4",
    )}>
      {status === "success" && <CheckCircle2 className="w-3 h-3" />}
      {status === "error" && <XCircle className="w-3 h-3" />}
      {status === "pending" && <Clock className="w-3 h-3 animate-pulse" />}
      {status}
    </span>
  )
}

// Hero Section - Command Center Dashboard
function HeroSection() {
  const [terminalLines, setTerminalLines] = useState<string[]>([])
  
  useEffect(() => {
    const lines = [
      "$ whoami",
      "great-anthony@devops:~$ initializing portfolio...",
      "→ Loading systems... ✓",
      "→ Connecting to databases... ✓",
      "→ Starting containers... ✓",
      "→ Deploying services... ✓",
      "",
      "Welcome to Great-Anthony's Command Center",
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    ]
    
    let i = 0
    const interval = setInterval(() => {
      if (i < lines.length) {
        setTerminalLines(prev => [...prev, lines[i]])
        i++
      } else {
        clearInterval(interval)
      }
    }, 200)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen pt-20 pb-12 px-6 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan-line" />
      </div>
      
      <div className="max-w-7xl mx-auto relative">
        {/* Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 rounded-lg glass border border-border">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-chart-3" />
              <span className="text-sm font-mono">System Online</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Gauge className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono">{systemStatus.uptime}% Uptime</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground font-mono">
              {new Date().toLocaleString()}
            </span>
          </div>
        </div>
        
        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Profile Panel */}
          <div className="lg:col-span-2 glass border border-border rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="text-sm font-mono text-muted-foreground">operator.profile</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                {portfolioData.name}
              </h1>
              
              <p className="text-xl text-primary font-medium mb-4">
                {portfolioData.title}
              </p>
              
              <p className="text-muted-foreground mb-6 max-w-xl leading-relaxed">
                {portfolioData.summary}
              </p>
              
              <div className="flex flex-wrap gap-3">
                <Button className="bg-chart-3 hover:bg-chart-3/90 text-primary-foreground" asChild>
                  <a href="#projects">
                    <Workflow className="w-4 h-4 mr-2" />
                    View Projects
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={portfolioData.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#contact">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </a>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Terminal Panel */}
          <div className="glass border border-border rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-chart-5" />
                <div className="w-2.5 h-2.5 rounded-full bg-chart-4" />
                <div className="w-2.5 h-2.5 rounded-full bg-chart-3" />
              </div>
              <span className="text-xs text-muted-foreground font-mono ml-2">system.log</span>
            </div>
            <div className="p-4 font-mono text-xs h-64 overflow-auto">
              {terminalLines.map((line, i) => (
                <div key={i} className={cn(
                  "mb-1",
                  line.startsWith("$") && "text-chart-3",
                  line.startsWith("→") && "text-primary",
                  line.startsWith("Welcome") && "text-chart-4 font-bold mt-2",
                  line.startsWith("━") && "text-muted-foreground",
                )}>
                  {line}
                </div>
              ))}
              <span className="text-chart-3 cursor-blink">$</span>
            </div>
          </div>
        </div>
        
        {/* Status Widgets */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-mono">Deployments</span>
              <Container className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-chart-3">{systemStatus.deployments.success}</div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <StatusIndicator status="success" />
              <span className="text-muted-foreground">successful</span>
            </div>
          </div>
          
          <div className="glass border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-mono">Containers</span>
              <Server className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">{systemStatus.containers}</div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
              <span className="text-muted-foreground">running</span>
            </div>
          </div>
          
          <div className="glass border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-mono">Pipelines</span>
              <GitBranch className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold">{systemStatus.pipelines}</div>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <Activity className="w-3 h-3 text-chart-3" />
              <span className="text-muted-foreground">active</span>
            </div>
          </div>
          
          <div className="glass border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-mono">Uptime</span>
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-chart-3">{systemStatus.uptime}%</div>
            <Progress value={systemStatus.uptime} className="h-1 mt-3" />
          </div>
        </div>
      </div>
    </section>
  )
}

// Skills Section - Tech Stack Dashboard
function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Cpu className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Tech Stack</h2>
        </div>
        
        <h3 className="text-3xl font-bold mb-10">System Capabilities</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolioData.skillCategories.map((category, index) => (
            <div 
              key={category.name}
              className="glass border border-border rounded-xl p-5 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  {index === 0 && <Container className="w-5 h-5 text-primary" />}
                  {index === 1 && <Cloud className="w-5 h-5 text-accent" />}
                  {index === 2 && <Server className="w-5 h-5 text-chart-3" />}
                  {index === 3 && <Zap className="w-5 h-5 text-chart-4" />}
                  {index === 4 && <Database className="w-5 h-5 text-primary" />}
                  {index === 5 && <Cpu className="w-5 h-5 text-accent" />}
                  {index === 6 && <Terminal className="w-5 h-5 text-chart-3" />}
                  <h4 className="font-semibold">{category.name}</h4>
                </div>
                <Badge variant="outline" className="text-xs">
                  {category.skills.length} tools
                </Badge>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground group-hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section - Deployment Logs Style
function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="absolute inset-0 dot-pattern opacity-10" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center gap-3 mb-8">
          <Workflow className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Projects</h2>
        </div>
        
        <h3 className="text-3xl font-bold mb-10">Deployment History</h3>
        
        <div className="space-y-6">
          {portfolioData.projects.map((project, index) => (
            <div 
              key={project.name}
              className="glass border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all group"
            >
              {/* Project Header - Like a deployment log entry */}
              <div className="flex items-center justify-between px-6 py-4 bg-secondary/30 border-b border-border">
                <div className="flex items-center gap-4">
                  <StatusIndicator status="success" />
                  <div>
                    <span className="font-mono text-sm text-muted-foreground">deploy-{String(index + 1).padStart(3, "0")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {project.award && (
                    <Badge className="bg-chart-4/20 text-chart-4 border-chart-4/30">
                      <Award className="w-3 h-3 mr-1" />
                      {project.award}
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold mb-1">{project.name}</h4>
                    <p className="text-primary font-medium mb-4">{project.tagline}</p>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Terminal-style features */}
                    <TerminalWindow title={`${project.name.toLowerCase()}/features.log`}>
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2 mb-1">
                          <span className="text-chart-3">✓</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </TerminalWindow>
                  </div>
                  
                  {/* Tech Stack Panel */}
                  <div className="lg:w-72 shrink-0">
                    <div className="glass border border-border rounded-lg p-4">
                      <h5 className="text-xs font-mono text-muted-foreground mb-3 flex items-center gap-2">
                        <Container className="w-3 h-3" />
                        STACK
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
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
  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Experience</h2>
        </div>
        
        <h3 className="text-3xl font-bold mb-10">Career Log</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {portfolioData.experience.map((exp, index) => (
            <div 
              key={exp.role}
              className="glass border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                  exp.type === "leadership" ? "bg-primary/20" : "bg-chart-3/20"
                )}>
                  {exp.type === "leadership" ? (
                    <Users className="w-5 h-5 text-primary" />
                  ) : (
                    <Briefcase className="w-5 h-5 text-chart-3" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{exp.role}</h4>
                  <p className="text-primary text-sm mb-1">{exp.company}</p>
                  <p className="text-muted-foreground text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Education Section
function EducationSection() {
  return (
    <section id="education" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Education</h2>
        </div>
        
        <div className="glass border border-border rounded-xl p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">{portfolioData.education.school}</h3>
                <p className="text-muted-foreground mb-1">{portfolioData.education.degree}</p>
                <p className="text-primary text-sm">{portfolioData.education.graduation}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {portfolioData.education.honors.map((honor) => (
                <Badge key={honor} className="bg-chart-3/20 text-chart-3 border-chart-3/30">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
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
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Mail className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">Contact</h2>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
          Ready to deploy your next project?
        </h3>
        
        <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
          Available for DevOps, backend engineering, and AI systems roles.
          {"Let's"} build something reliable together.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Button size="lg" className="bg-chart-3 hover:bg-chart-3/90" asChild>
            <a href={`mailto:${portfolioData.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              Start Conversation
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
        
        <a href="#" className="inline-flex items-center gap-2 text-primary hover:underline font-mono text-sm">
          <FileText className="w-4 h-4" />
          resume.pdf
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
          <Terminal className="w-4 h-4" />
          <span>© {new Date().getFullYear()} {portfolioData.name}</span>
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
          <a 
            href={`mailto:${portfolioData.email}`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

// Main Variant B Component
export function CommandCenter() {
  return (
    <div className="relative">
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
