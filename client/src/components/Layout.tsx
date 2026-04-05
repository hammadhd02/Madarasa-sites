import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  BookOpen, GraduationCap, Calendar, Users, Mail, Home,
  Sparkles, BadgeDollarSign, MoreVertical,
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
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  function handleNavClick() {
    setOpen(false);
  }

  return (
    <div className="min-h-screen flex bg-background font-sans">
      <div className="absolute inset-0 bg-pattern pointer-events-none z-0" />

      {/* ── LEFT SIDEBAR ── */}
      <div className="fixed top-0 left-0 h-screen z-50 flex">

        {/* Collapsed strip — always visible */}
        <div className="w-12 h-full bg-primary flex flex-col items-center py-4 gap-4 shadow-2xl">
          {/* Logo icon */}
          <Link href="/" onClick={handleNavClick}>
            <div className="bg-white p-0.5 rounded-lg shadow cursor-pointer hover:scale-105 transition-transform">
              <img src={logoImg} alt="Logo" className="h-8 w-8 object-contain" />
            </div>
          </Link>

          {/* 3-dot toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            data-testid="three-dot-menu-button"
            aria-label="Toggle navigation"
            className={cn(
              "mt-1 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200",
              open
                ? "bg-accent border-accent text-primary rotate-90"
                : "bg-white/10 border-white/20 text-white hover:bg-white/20"
            )}
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {/* Mini icon links (always visible in strip) */}
          <div className="flex flex-col items-center gap-1 mt-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={handleNavClick}>
                  <div
                    title={item.label}
                    className={cn(
                      "w-8 h-8 flex items-center justify-center rounded-lg cursor-pointer transition-all duration-150",
                      isActive
                        ? "bg-accent text-primary"
                        : "text-white/60 hover:bg-white/15 hover:text-white"
                    )}
                  >
                    <item.icon className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Expanded panel — slides in when open */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 200, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="h-full bg-primary border-l border-white/10 overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-4 py-5 border-b border-white/15 shrink-0">
                <p className="font-serif text-sm font-bold text-white whitespace-nowrap leading-tight">
                  Ehya Ul Uloom Niswa
                </p>
                <p className="font-urdu text-xs text-white/60 mt-0.5 whitespace-nowrap" dir="rtl">
                  جامعہ اسلامیہ احیاء العلوم نسواں
                </p>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto py-3">
                {navItems.map((item) => {
                  const isActive = location === item.href;
                  return (
                    <Link key={item.href} href={item.href}>
                      <div
                        onClick={handleNavClick}
                        className={cn(
                          "flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 group whitespace-nowrap",
                          isActive
                            ? "bg-accent/25 border border-accent/40"
                            : "hover:bg-white/10 border border-transparent"
                        )}
                        data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className={cn(
                          "p-1.5 rounded-lg shrink-0 transition-colors",
                          isActive
                            ? "bg-accent text-primary"
                            : "bg-white/10 text-white group-hover:bg-accent group-hover:text-primary"
                        )}>
                          <item.icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className={cn(
                            "text-sm font-medium leading-tight",
                            isActive ? "text-accent font-semibold" : "text-white/90"
                          )}>{item.label}</span>
                          <span className="font-urdu text-[10px] text-white/50 leading-snug" dir="rtl">
                            {item.labelUrdu}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </nav>

              {/* Bottom info */}
              <div className="px-4 py-3 border-t border-white/15 shrink-0">
                <p className="text-white/40 text-[10px] leading-relaxed whitespace-nowrap">
                  Hasan Nagar, Hyderabad<br />
                  9849132838 · 9701013912
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── MAIN AREA (offset by collapsed strip) ── */}
      <div className="flex-1 flex flex-col ml-12 relative z-10">
        <main className="flex-1 container mx-auto px-6 py-8">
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
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-6 grid grid-cols-3 gap-8">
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
          <div className="container mx-auto px-6 mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Jamia Islamia Ehya-ul-Uloom Niswa. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}
