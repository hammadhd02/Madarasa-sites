import { ReactNode, useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  BookOpen, GraduationCap, Calendar, Users, Mail, Home,
  Sparkles, BadgeDollarSign, MoreVertical, X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.png";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { href: "/", label: "Home", labelUrdu: "ہوم", icon: Home },
  { href: "/about", label: "About Us", labelUrdu: "ہمارے بارے میں", icon: BookOpen },
  { href: "/knowledge", label: "Knowledge Hub", labelUrdu: "علم کا مرکز", icon: Sparkles },
  { href: "/courses", label: "Courses", labelUrdu: "کورسز", icon: GraduationCap },
  { href: "/events", label: "Events", labelUrdu: "تقریبات", icon: Calendar },
  { href: "/teachers", label: "Teachers", labelUrdu: "اساتذہ", icon: Users },
  { href: "/fees", label: "Fee Structure", labelUrdu: "فیس کا نظام", icon: BadgeDollarSign },
  { href: "/contact", label: "Contact", labelUrdu: "رابطہ کریں", icon: Mail },
];

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [location] = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setSidebarOpen(false);
      }
    }
    if (sidebarOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans relative overflow-x-hidden">
      <div className="absolute inset-0 bg-pattern pointer-events-none z-0" />

      {/* ── TOP NAVBAR ── */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-white p-1 rounded-xl shadow-sm border border-primary/10">
              <img src={logoImg} alt="Madrasa Logo" className="h-10 w-10 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-primary tracking-tight">
                Ehya Ul Uloom Niswa
              </span>
              <span className="font-urdu text-sm text-primary/80 leading-none mt-0.5" dir="rtl">
                جامعہ اسلامیہ احیاء العلوم نسواں
              </span>
            </div>
          </Link>

          {/* Horizontal nav */}
          <nav className="flex items-center gap-1 ml-auto">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-1.5",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}>
                    <item.icon className="h-3.5 w-3.5 shrink-0" />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ── FIXED LEFT 3-DOT BUTTON + DROPDOWN ── */}
      <div
        ref={menuRef}
        className="fixed left-4 bottom-8 z-[60] flex flex-col-reverse items-start gap-2"
        data-testid="left-sidebar-trigger"
      >
        {/* Nav items dropdown — open above the button */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mb-2 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden w-56"
            >
              {/* Header */}
              <div className="bg-primary px-4 py-3 flex items-center justify-between">
                <span className="text-white font-bold text-sm tracking-wide">Navigation</span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="text-white/70 hover:text-white transition-colors"
                  data-testid="close-sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="py-2">
                {navItems.map((item) => {
                  const isActive = location === item.href;
                  return (
                    <Link key={item.href} href={item.href}>
                      <div
                        className={cn(
                          "flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-all duration-150",
                          isActive
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground hover:bg-secondary hover:text-primary"
                        )}
                        data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className={cn(
                          "p-1.5 rounded-lg shrink-0",
                          isActive ? "bg-primary text-white" : "bg-secondary text-primary"
                        )}>
                          <item.icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-medium leading-tight">{item.label}</span>
                          <span className="font-urdu text-xs text-muted-foreground leading-snug" dir="rtl">{item.labelUrdu}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The 3-dot trigger button */}
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-11 h-11 rounded-full shadow-xl border transition-all duration-200",
            sidebarOpen
              ? "bg-primary border-primary text-white rotate-90"
              : "bg-background border-border text-primary hover:bg-primary hover:text-white hover:border-primary"
          )}
          data-testid="three-dot-menu-button"
          aria-label="Open navigation menu"
        >
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-primary text-primary-foreground py-12 relative z-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-1 rounded-lg shrink-0">
                <img src={logoImg} alt="Madrasa Logo" className="h-6 w-6 object-contain" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-serif text-xl font-bold text-white leading-tight">Jamia Islamia</h3>
                <span className="font-urdu text-sm text-white/80 leading-none mt-1" dir="rtl">
                  جامعہ اسلامیہ
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Jamia Islamia Ehya-ul-Uloom Niswa: Nurturing hearts and minds with sacred knowledge and spiritual growth.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2">
              {navItems.slice(0, 4).map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 text-accent">Contact</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Hasan Nagar, Ranga Reddy Dist.</li>
              <li>Hyderabad, Telangana — 500052</li>
              <li>hammadhd02@gmail.com</li>
              <li>9849132838 · 9701013912</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Jamia Islamia Ehya-ul-Uloom Niswa. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
