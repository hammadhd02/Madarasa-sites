import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  BookOpen, GraduationCap, Calendar, Users, Mail, Home,
  Sparkles, BadgeDollarSign,
} from "lucide-react";
import { motion } from "framer-motion";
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
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex bg-background font-sans">
      <div className="absolute inset-0 bg-pattern pointer-events-none z-0" />

      {/* ── LEFT SIDEBAR ── */}
      <aside className="fixed top-0 left-0 h-screen w-56 z-50 flex flex-col bg-primary shadow-2xl">

        {/* Logo block */}
        <Link href="/">
          <div className="flex flex-col items-center gap-2 px-4 py-6 border-b border-white/15 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="bg-white p-1.5 rounded-xl shadow-md border border-primary/10">
              <img src={logoImg} alt="Madrasa Logo" className="h-12 w-12 object-contain" />
            </div>
            <div className="text-center">
              <span className="block font-serif text-sm font-bold text-white leading-tight">
                Ehya Ul Uloom Niswa
              </span>
              <span className="block font-urdu text-xs text-white/70 leading-relaxed mt-0.5" dir="rtl">
                جامعہ اسلامیہ احیاء العلوم نسواں
              </span>
            </div>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-3">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 group",
                    isActive
                      ? "bg-accent/25 border border-accent/40"
                      : "hover:bg-white/10 border border-transparent"
                  )}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className={cn(
                    "p-1.5 rounded-lg shrink-0 transition-colors",
                    isActive ? "bg-accent text-primary" : "bg-white/10 text-white group-hover:bg-accent group-hover:text-primary"
                  )}>
                    <item.icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className={cn(
                      "text-sm font-medium leading-tight truncate",
                      isActive ? "text-accent font-semibold" : "text-white/90"
                    )}>{item.label}</span>
                    <span className="font-urdu text-[10px] text-white/50 leading-snug truncate" dir="rtl">
                      {item.labelUrdu}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="px-4 py-4 border-t border-white/15 text-center">
          <p className="text-white/40 text-[10px] leading-relaxed">
            Hasan Nagar, Hyderabad<br />
            9849132838 · 9701013912
          </p>
        </div>
      </aside>

      {/* ── MAIN AREA (offset by sidebar) ── */}
      <div className="flex-1 flex flex-col ml-56 relative z-10">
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
