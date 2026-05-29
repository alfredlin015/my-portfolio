"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Moon, Sun, ArrowRight, ExternalLink, Github, 
  MapPin, Calendar, Users 
} from 'lucide-react';
import { toast } from 'sonner';

// Types
interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tech: string[];
  image: string;
  color: string;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  year: string;
}

interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

// Portfolio Data - 易於自訂
const PERSONAL = {
  name: "林睿哲",
  title: "前端工程師 & 產品設計師",
  location: "台北，台灣",
  email: "jason.lin@email.com",
  github: "https://github.com/jasonlin",
  linkedin: "https://linkedin.com/in/jasonlin",
  bio: "擁有 5 年以上經驗的產品導向工程師，專注於打造高品質、使用者喜愛的數位介面。擅長將複雜的需求轉化為簡潔優雅的解決方案。",
  shortBio: "我相信偉大的產品來自於細膩的細節與深刻的同理心。",
};

const SKILLS = [
  { name: "TypeScript", level: 95, category: "Frontend" },
  { name: "React / Next.js", level: 95, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Framer Motion", level: 88, category: "Frontend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 75, category: "Backend" },
  { name: "Figma", level: 90, category: "Design" },
  { name: "Design Systems", level: 93, category: "Design" },
  { name: "Accessibility (a11y)", level: 85, category: "Other" },
  { name: "Performance Optimization", level: 88, category: "Other" },
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Flow — 團隊協作平台",
    description: "新一代任務與知識管理工具，幫助 120+ 團隊提升 40% 生產力。",
    longDescription: "Flow 是一個專為現代團隊打造的協作平台，整合任務管理、即時討論與知識庫。擔任產品設計與前端開發負責人，從零開始建立設計系統與核心互動體驗。專案獲得 2024 Product Hunt 年度最佳工具提名。",
    category: "Web App",
    tech: ["Next.js", "TypeScript", "Tailwind", "Prisma", "tRPC"],
    image: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
    color: "#3b82f6",
    liveUrl: "https://flow-demo.vercel.app",
    githubUrl: "https://github.com/jasonlin/flow",
    role: "產品設計師 & 前端負責人",
    year: "2023",
  },
  {
    id: 2,
    title: "Aura — 設計系統",
    description: "企業級設計系統，包含 120+ 元件與完整文件，服務多個事業群。",
    longDescription: "Aura 是為大型組織打造的設計系統，涵蓋基礎元件、複雜模式與 Figma 對應。建立完整的 token 系統、互動規範與無障礙標準，讓不同團隊能快速一致地交付產品。目前已應用在 8 個核心產品上。",
    category: "Design System",
    tech: ["React", "TypeScript", "Storybook", "Figma", "CSS Variables"],
    image: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "#6366f1",
    liveUrl: "https://aura-design.vercel.app",
    githubUrl: "https://github.com/jasonlin/aura",
    role: "設計系統負責人",
    year: "2024",
  },
  {
    id: 3,
    title: "Lumina — 個人財務 App",
    description: "簡潔優雅的個人理財應用程式，獲得 App Store 編輯推薦。",
    longDescription: "Lumina 重新思考個人財務追蹤體驗。使用精細動畫與直覺手勢，讓使用者輕鬆記帳與分析消費模式。負責完整 UI/UX 設計與 React Native 開發。首月即登上台灣財經類別前 10 名。",
    category: "Mobile App",
    tech: ["React Native", "TypeScript", "Reanimated", "Supabase"],
    image: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    color: "#10b981",
    liveUrl: "https://lumina-app.com",
    role: "獨立開發者 & 設計師",
    year: "2022",
  },
  {
    id: 4,
    title: "Vivid — 視覺內容平台",
    description: "創作者導向的視覺靈感與作品展示平台，月活躍用戶超過 85k。",
    longDescription: "Vivid 讓設計師與創作者能更美觀地展示作品。重點打造極致流暢的瀑布流與圖片預覽體驗，支援豐富標籤系統與收藏功能。擔任前端技術負責人，優化首屏載入時間至 1.1s。",
    category: "Web App",
    tech: ["Next.js 14", "Framer Motion", "Cloudinary", "Redis"],
    image: "linear-gradient(135deg, #c026ff 0%, #e11d48 100%)",
    color: "#e11d48",
    liveUrl: "https://vivid.gallery",
    githubUrl: "https://github.com/jasonlin/vivid",
    role: "前端技術負責人",
    year: "2023",
  },
  {
    id: 5,
    title: "Pulse — 即時儀表板",
    description: "SaaS 產品的即時數據監控平台，支援自訂視覺化與告警。",
    longDescription: "Pulse 提供企業客戶即時觀察產品健康度與用戶行為的能力。使用 WebSocket 實現低延遲更新，並設計高度彈性的圖表系統。專案幫助客戶平均縮短問題發現時間 65%。",
    category: "Web App",
    tech: ["Next.js", "Tremor", "WebSocket", "PostgreSQL"],
    image: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
    color: "#f97316",
    liveUrl: "https://pulse-dashboard.vercel.app",
    role: "全端工程師",
    year: "2024",
  },
  {
    id: 6,
    title: "Minimal — 品牌識別網站",
    description: "為頂尖獨立工作室打造的極簡品牌官網與作品集。",
    longDescription: "Minimal 是一次純粹的品牌體驗設計專案。從策略、視覺識別到完整互動網站，全部由我獨立完成。採用極致的留白與微互動，獲得多個設計獎項肯定。",
    category: "Design System",
    tech: ["Next.js", "GSAP", "Framer Motion", "Three.js"],
    image: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)",
    color: "#52525b",
    liveUrl: "https://minimal.studio",
    role: "獨立設計師 & 開發者",
    year: "2021",
  },
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: "Lumina Tech",
    role: "資深前端工程師 / 設計系統負責人",
    period: "2022 — 現在",
    description: "領導設計系統與前端基礎建設團隊，服務超過 30 萬月活躍用戶。",
    highlights: [
      "建立企業級設計系統，元件採用率達 94%",
      "推動 Next.js 14 App Router 遷移，效能提升 38%",
      "設計並實作無障礙標準，通過 WCAG 2.2 AA 認證"
    ],
  },
  {
    id: 2,
    company: "Studio K",
    role: "產品設計師 & 前端工程師",
    period: "2020 — 2022",
    description: "與跨領域團隊合作，為新創公司打造 12+ 個數位產品。",
    highlights: [
      "從 0 到 1 打造 Flow 協作平台，獲得 Product Hunt 肯定",
      "負責所有產品的 UI/UX 設計與前端開發",
      "建立設計流程與元件庫，讓團隊效率提升 3 倍"
    ],
  },
  {
    id: 3,
    company: "Freelance",
    role: "獨立產品設計師 & 工程師",
    period: "2019 — 2020",
    description: "為不同產業客戶提供端到端產品設計與開發服務。",
    highlights: [
      "完成 20+ 個品牌官網與數位產品專案",
      "與知名獨立工作室合作 Minimal 品牌專案",
      "累積豐富的設計系統與互動設計實務經驗"
    ],
  },
];

const CATEGORIES = ["全部", "Web App", "Mobile App", "Design System"] as const;

type Category = typeof CATEGORIES[number];

// Main Component
export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeFilter, setActiveFilter] = useState<Category>("全部");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dark mode toggle (simple but effective)
  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    
    if (newDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('--bg', '#09090b');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('--bg', '#fafafa');
    }
  };

  // Smooth scroll
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  // Project filtering
  const filteredProjects = activeFilter === "全部" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  // Contact form handler (simulated)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("請填寫所有欄位");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 900));

    toast.success("感謝你的來信！我會在 24 小時內回覆。", {
      description: "已收到你的訊息",
      action: {
        label: "關閉",
        onClick: () => {},
      },
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 selection:bg-indigo-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-semibold text-xl tracking-tight cursor-pointer flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold">LR</div>
            {PERSONAL.name}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm">
            {[
              { label: "關於我", id: "about" },
              { label: "技能", id: "skills" },
              { label: "作品集", id: "projects" },
              { label: "經歷", id: "experience" },
              { label: "聯絡", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link text-zinc-400 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
              aria-label="切換主題"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA Button */}
            <button
              onClick={() => scrollTo("contact")}
              className="hidden md:block px-5 py-2.5 rounded-2xl bg-white text-zinc-950 text-sm font-medium hover:bg-zinc-200 active:scale-[0.985] transition-all"
            >
              聯絡我
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center"
              aria-label="選單"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 bg-zinc-950"
            >
              <div className="px-6 py-8 flex flex-col gap-6 text-lg">
                {[
                  { label: "關於我", id: "about" },
                  { label: "技能", id: "skills" },
                  { label: "作品集", id: "projects" },
                  { label: "經歷", id: "experience" },
                  { label: "聯絡", id: "contact" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className="text-left text-zinc-300 active:text-white"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollTo("contact")}
                  className="mt-2 w-full py-3.5 rounded-2xl bg-white text-zinc-950 font-medium"
                >
                  開始合作
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 min-h-[100dvh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_0.8px,transparent_1px)] bg-[length:4px_4px] opacity-50" />
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 text-xs tracking-[3px] mb-8 border border-white/10">
              台北・台灣
            </div>

            <h1 className="text-7xl md:text-[92px] leading-[0.92] tracking-tighter font-semibold mb-6">
              {PERSONAL.name}<br />
              <span className="gradient-text">{PERSONAL.title}</span>
            </h1>

            <p className="max-w-xl mx-auto text-xl md:text-2xl text-zinc-400 mb-12 tracking-tight">
              {PERSONAL.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => scrollTo("projects")}
                className="group flex items-center justify-center gap-3 w-full sm:w-auto px-9 py-4 rounded-3xl bg-white text-lg font-medium text-zinc-950 hover:bg-zinc-100 active:scale-[0.985] transition-all"
              >
                查看作品集
                <ArrowRight className="group-hover:translate-x-0.5 transition" size={20} />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="w-full sm:w-auto px-9 py-4 rounded-3xl border border-white/20 hover:bg-white/5 text-lg font-medium transition-all active:bg-white/10"
              >
                聊聊合作
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block">
          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs tracking-[4px] text-zinc-500"
          >
            向下捲動探索
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 pt-16 pb-24 border-t border-white/10">
        <div className="grid md:grid-cols-12 gap-x-16 gap-y-10 items-center">
          <div className="md:col-span-5">
            <div className="sticky top-24">
              <div className="text-sm text-indigo-400 tracking-[2px] mb-3">關於我</div>
              <h2 className="text-6xl tracking-[-2.2px] font-semibold leading-none">我喜歡<br />把事情<br />做好。</h2>
            </div>
          </div>

          <div className="md:col-span-7 space-y-7 text-xl text-zinc-400 leading-tight tracking-tight">
            <p>{PERSONAL.bio}</p>
            <p>{PERSONAL.shortBio}</p>
            <div className="pt-6 flex items-center gap-4 text-sm text-zinc-500">
              <div className="flex items-center gap-1.5">
                <MapPin size={16} /> {PERSONAL.location}
              </div>
              <div className="w-px h-3 bg-white/20" />
              <div>5 年以上經驗</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-zinc-900/50 py-20 border-y border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <div className="text-sm text-indigo-400 tracking-[2px] mb-3">專業技能</div>
              <h3 className="text-5xl tracking-[-1.8px] font-semibold">我擅長的領域</h3>
            </div>
            <p className="max-w-md text-zinc-400">持續精進的技術堆疊與設計方法論</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {SKILLS.map((skill, index) => (
              <div key={index} className="skill-pill group flex items-center justify-between gap-6 bg-zinc-950 border border-white/10 rounded-3xl px-7 py-5">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{skill.name}</div>
                  <div className="text-[10px] px-2.5 py-px rounded bg-white/5 text-zinc-500">{skill.category}</div>
                </div>
                <div className="flex items-center gap-3 w-28">
                  <div className="flex-1 h-px bg-white/10 rounded">
                    <div 
                      className="h-px bg-indigo-400 transition-all" 
                      style={{ width: `${skill.level}%` }} 
                    />
                  </div>
                  <div className="text-xs font-mono text-zinc-500 w-7 text-right">{skill.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-sm text-indigo-400 tracking-[2px] mb-3">精選作品</div>
            <h3 className="text-5xl tracking-[-1.6px] font-semibold">我參與打造的產品</h3>
          </div>
          <p className="text-zinc-400 max-w-sm">每一個專案都代表一次對品質與體驗的執著追求。</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-9">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`filter-btn px-6 py-2 text-sm rounded-2xl border transition-all ${
                activeFilter === cat 
                  ? 'active bg-zinc-900 border-white/20 text-white' 
                  : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: Math.min(index * 0.03, 0.2) }}
                onClick={() => setSelectedProject(project)}
                className="project-card group cursor-pointer bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col"
              >
                {/* Visual Header */}
                <div 
                  className="h-56 relative flex items-center justify-center"
                  style={{ background: project.image }}
                >
                  <div className="text-center px-8">
                    <div className="uppercase tracking-[4px] text-xs mb-3 text-white/60">{project.category} · {project.year}</div>
                    <div className="text-white text-4xl font-semibold tracking-tight">{project.title.split("—")[0]}</div>
                  </div>
                  <div className="absolute top-5 right-5 px-3.5 py-1 text-xs rounded-full bg-black/40 backdrop-blur text-white/80">
                    {project.role.split(" ")[0]}
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h4 className="font-semibold text-xl tracking-tight mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h4>
                  <p className="text-zinc-400 text-[15px] leading-relaxed mb-auto line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-2 pt-6 mt-auto">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-xs px-3 py-1 bg-white/5 rounded-full text-zinc-400">{t}</span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-3 py-1 text-zinc-500">+{project.tech.length - 3}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-white/10 bg-zinc-900/40 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-sm text-indigo-400 tracking-[2px] mb-3">職業經歷</div>
            <h3 className="text-5xl tracking-[-1.6px] font-semibold">從設計到工程的實踐之路</h3>
          </div>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <div key={index} className="timeline-item group grid md:grid-cols-12 gap-x-10 border-l border-white/10 pl-8 md:pl-0 md:border-l-0 relative">
                <div className="md:col-span-3 mb-3 md:mb-0">
                  <div className="font-medium text-lg tracking-tight">{exp.company}</div>
                  <div className="text-sm text-zinc-500 flex items-center gap-1.5 mt-1">
                    <Calendar size={14} /> {exp.period}
                  </div>
                </div>
                <div className="md:col-span-9">
                  <div className="font-medium text-xl tracking-tight mb-3">{exp.role}</div>
                  <p className="text-zinc-400 mb-5 leading-relaxed">{exp.description}</p>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <div className="mt-1.5 w-1 h-1 rounded-full bg-indigo-400/70 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <div className="text-sm text-indigo-400 tracking-[3px] mb-4">下一步</div>
          <h3 className="text-6xl font-semibold tracking-[-2px] mb-4">一起打造<br />更好的產品</h3>
          <p className="text-xl text-zinc-400 max-w-sm mx-auto">無論是新專案、顧問合作，或只是想聊聊設計與工程，都歡迎與我聯繫。</p>
        </div>

        <div className="grid md:grid-cols-5 gap-14">
          {/* Contact Info */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <div className="text-sm text-zinc-500 mb-2">電子郵件</div>
              <a href={`mailto:${PERSONAL.email}`} className="text-2xl hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                {PERSONAL.email}
                <ExternalLink size={16} className="opacity-40 group-hover:opacity-100" />
              </a>
            </div>

            <div className="space-y-6 pt-3 text-sm">
              <a href={PERSONAL.github} target="_blank" className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors"><Github size={19} /></div>
                <div>
                  <div className="font-medium">GitHub</div>
                  <div className="text-zinc-500">查看開源專案</div>
                </div>
              </a>
              <a href={PERSONAL.linkedin} target="_blank" className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors"><Users size={19} /></div>
                <div>
                  <div className="font-medium">LinkedIn</div>
                  <div className="text-zinc-500">專業履歷與推薦</div>
                </div>
              </a>
            </div>

            <div className="pt-8 border-t border-white/10 text-xs text-zinc-500">
              通常會在 24 小時內回覆。
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="你的名字"
                className="form-input w-full rounded-3xl px-7 py-4 text-lg placeholder:text-zinc-500"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="電子郵件地址"
                className="form-input w-full rounded-3xl px-7 py-4 text-lg placeholder:text-zinc-500"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="想和我討論什麼專案或想法？"
                rows={6}
                className="form-input w-full rounded-3xl px-7 py-5 text-lg placeholder:text-zinc-500 resize-y"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 text-lg font-medium rounded-3xl bg-white text-zinc-950 hover:bg-zinc-100 disabled:opacity-70 active:scale-[0.985] transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? "寄送中..." : "傳送訊息"}
              {!isSubmitting && <ArrowRight size={19} />}
            </button>
            <p className="text-center text-xs text-zinc-500 pt-2">你的資料只會用於回覆這次聯繫。</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-y-4 text-zinc-500">
          <div>© {new Date().getFullYear()} {PERSONAL.name}. 保留所有權利。</div>
          <div className="flex gap-x-8">
            <button onClick={() => scrollTo("about")} className="hover:text-zinc-300">關於</button>
            <button onClick={() => scrollTo("projects")} className="hover:text-zinc-300">作品</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-zinc-300">聯絡</button>
          </div>
          <div>用 Next.js + TypeScript 打造</div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div 
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 md:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 20 }}
              transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="modal w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden max-h-[92dvh] flex flex-col"
            >
              {/* Modal Header */}
              <div 
                className="h-72 flex-shrink-0 relative flex items-center px-9"
                style={{ background: selectedProject.image }}
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-7 right-7 text-white/70 hover:text-white p-2 rounded-xl hover:bg-black/20 transition"
                >
                  <X size={24} />
                </button>

                <div>
                  <div className="flex items-center gap-3 text-white/70 text-sm mb-2">
                    <span>{selectedProject.category}</span>
                    <span className="w-1 h-1 bg-white/50 rounded-full" />
                    <span>{selectedProject.year}</span>
                  </div>
                  <h3 className="text-white text-6xl font-semibold tracking-[-1.5px]">{selectedProject.title}</h3>
                  <p className="text-white/70 mt-2 text-xl">{selectedProject.role}</p>
                </div>
              </div>

              <div className="modal-content overflow-auto p-9 flex-1 text-[15px] leading-relaxed">
                <p className="text-xl text-zinc-300 max-w-3xl tracking-tight mb-10">{selectedProject.longDescription}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div>
                    <div className="uppercase text-xs tracking-[2px] text-zinc-500 mb-3">使用的技術</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, i) => (
                        <div key={i} className="px-5 py-1.5 bg-white/5 rounded-2xl text-sm border border-white/10">{tech}</div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="uppercase text-xs tracking-[2px] text-zinc-500 mb-3">專案資訊</div>
                    <div className="space-y-2 text-zinc-400">
                      <div>角色：{selectedProject.role}</div>
                      <div>年份：{selectedProject.year}</div>
                      <div>類型：{selectedProject.category}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex-shrink-0 border-t border-white/10 p-8 flex flex-col sm:flex-row gap-3 bg-black/40">
                {selectedProject.liveUrl && (
                  <a 
                    href={selectedProject.liveUrl} 
                    target="_blank" 
                    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-white text-zinc-950 font-medium hover:bg-zinc-100 active:bg-zinc-200 transition"
                  >
                    查看線上作品 <ExternalLink size={17} />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a 
                    href={selectedProject.githubUrl} 
                    target="_blank" 
                    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl border border-white/20 hover:bg-white/5 transition"
                  >
                    <Github size={18} /> 檢視原始碼
                  </a>
                )}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 py-4 rounded-2xl border border-white/10 text-sm hover:bg-white/5 transition"
                >
                  關閉
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
