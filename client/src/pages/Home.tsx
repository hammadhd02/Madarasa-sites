import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnnouncements } from "@/hooks/use-madrasa";
import { Link } from "wouter";
import {
  ArrowRight, Calendar, Clock, Users, GraduationCap,
  Book, Bell, Sparkles, BookOpen, ShieldCheck, IndianRupee, Phone,
  Star, Award, Heart, Flame, Globe, ChevronRight, MapPin, CheckCircle2,
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import banner1 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.05_PM_1768891259021.jpeg";
import banner2 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.06_PM_1768891259022.jpeg";
import banner3 from "@assets/IMG_20260119_132242_1768813893243.jpg";
import libraryImg from "@assets/IMG_20260119_132256_1769270844047.jpg";
import activityImg from "@assets/IMG_20260119_132317_1769270844090.jpg";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const fadeLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, delay },
});

export default function Home() {
  const { data: announcements, isLoading } = useAnnouncements();

  return (
    <Layout>

      {/* ═══════════════════════════════════════════
          ADMISSIONS OPEN BANNER — Top of page
      ═══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl overflow-hidden mb-6 shadow-lg"
        data-testid="banner-admissions-open"
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent via-amber-500 to-accent animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDgiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjMiLz48L2c+PC9zdmc+')] opacity-40" />

        <div className="relative z-10 py-3.5 px-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          {/* Flashing dot */}
          <span className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
            </span>
            <span className="text-white font-bold text-base md:text-lg tracking-wide uppercase">
              Admissions Are Open!
            </span>
          </span>

          <span className="hidden sm:block text-white/60">·</span>

          <span className="font-urdu text-white text-lg md:text-xl font-bold leading-relaxed" dir="rtl">
            داخلے جاری ہیں — شائقین اولیائے طالبات عجلت فرمائیں
          </span>

          <span className="hidden sm:block text-white/60">·</span>

          <a href="tel:9849132838" className="shrink-0">
            <Button size="sm" className="bg-white text-amber-600 hover:bg-white/90 font-bold rounded-full px-5 shadow-md">
              <Phone className="h-3.5 w-3.5 mr-1.5" />
              Call Now
            </Button>
          </a>
        </div>
      </motion.div>

      {/* ═══════════════════════════════════════════
          HERO — Full-bleed cinematic
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center rounded-3xl overflow-hidden mb-20 shadow-2xl">
        <div className="absolute inset-0 z-0">
          <img src={banner1} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
        </div>

        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

        {/* Quranic Hadith watermark */}
        <div className="absolute top-6 right-8 text-right pointer-events-none select-none hidden md:block">
          <p className="font-urdu text-white/10 text-4xl leading-loose" dir="rtl">
            خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
          </p>
        </div>

        <div className="relative z-10 w-full px-8 md:px-16 py-20">
          <div className="max-w-3xl">
            <motion.div {...fadeUp(0)}>
              {/* Regd badge + est */}
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="inline-flex items-center gap-2 bg-accent/25 backdrop-blur-sm px-5 py-2 rounded-full border border-accent/40">
                  <Star className="h-3.5 w-3.5 text-accent fill-accent" />
                  <span className="text-sm font-bold text-accent uppercase tracking-widest">Est. 1995</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full border border-white/20">
                  <span className="text-sm font-semibold text-white/90">Regd. No. 5598/96</span>
                </div>
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] mb-4">
              Ehya Ul<br />
              <span className="text-accent">Uloom Niswa</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="font-urdu text-3xl md:text-4xl text-white/90 leading-relaxed mb-4" dir="rtl">
              جامعہ اسلامیہ احیاء العلوم (نسواں)
            </motion.p>

            {/* Quranic Hadith */}
            <motion.div {...fadeUp(0.25)} className="bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-2xl px-6 py-4 mb-6 max-w-xl">
              <p className="font-urdu text-accent text-xl leading-loose font-bold" dir="rtl">
                «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»
              </p>
              <p className="text-white/80 text-sm mt-1 italic">"The best of you are those who learn the Quran and teach it." — Sahih Bukhari</p>
            </motion.div>

            <motion.div {...fadeUp(0.3)} className="flex items-center gap-2 text-white/80 text-sm mb-8">
              <MapPin className="h-4 w-4 text-accent shrink-0" />
              <span>Hasan Nagar, Ranga Reddy District, Telangana (Hyderabad) — 500052</span>
            </motion.div>

            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
              <Link href="/courses">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-base px-8 py-6 rounded-2xl shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all hover:-translate-y-0.5">
                  Explore Courses <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 text-base px-8 py-6 rounded-2xl font-bold transition-all hover:-translate-y-0.5">
                  Contact Us
                </Button>
              </Link>
            </motion.div>

            {/* Phone numbers */}
            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4 mt-6">
              <a href="tel:9849132838" className="inline-flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                <Phone className="h-3.5 w-3.5" /> 9849132838
              </a>
              <a href="tel:9701013912" className="inline-flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                <Phone className="h-3.5 w-3.5" /> 9701013912
              </a>
            </motion.div>
          </div>
        </div>

        {/* Right side image stack — desktop only */}
        <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden lg:flex flex-col gap-2 p-4 pointer-events-none">
          <div className="flex-1 rounded-2xl overflow-hidden opacity-50">
            <img src={banner2} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 rounded-2xl overflow-hidden opacity-30">
            <img src={banner3} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS STRIP — Real numbers from flyer
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: "30+", label: "Years of Excellence", urdu: "برس کا تجربہ", icon: Award, gradient: "from-emerald-500 to-teal-600" },
            { number: "150+", label: "Students Enrolled", urdu: "طالبات زیرِ تعلیم", icon: Users, gradient: "from-violet-500 to-purple-600" },
            { number: "15+", label: "Hafiz-ul-Quran", urdu: "حافظاتِ قرآن", icon: BookOpen, gradient: "from-amber-500 to-orange-600" },
            { number: "9+", label: "Alima Graduates", urdu: "فارغ التحصیل عالمات", icon: Star, gradient: "from-rose-500 to-pink-600" },
          ].map((stat, i) => (
            <motion.div key={i} {...fadeUp(i * 0.1)} className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", stat.gradient)} />
              <div className="relative z-10 p-6 text-white text-center">
                <stat.icon className="h-7 w-7 mx-auto mb-3 opacity-80" />
                <div className="text-3xl md:text-4xl font-serif font-bold mb-1">{stat.number}</div>
                <div className="text-sm font-semibold opacity-90">{stat.label}</div>
                <div className="font-urdu text-xs opacity-75 mt-1" dir="rtl">{stat.urdu}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          OUR DEPARTMENTS — From the flyer
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <motion.div {...fadeUp()}>
            <Badge className="bg-accent/15 text-accent border-accent/30 mb-4 text-sm px-4 py-1.5">شعبہ جات</Badge>
          </motion.div>
          <motion.h2 {...fadeUp(0.1)} className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
            Our Departments
          </motion.h2>
          <motion.p {...fadeUp(0.15)} className="font-urdu text-2xl text-accent" dir="rtl">
            جامعہ میں حسبِ ذیل شعبہ جات میں داخلہ مطلوب ہے
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="h-1 w-16 bg-accent rounded-full mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Hifz with Tajweed",
              urdu: "شعبہ حفظ بالتجوید",
              desc: "Complete Quran memorisation with correct Tajweed rules and pronunciation, taught by experienced Hafiz faculty.",
              urduDesc: "تجوید کے ساتھ مکمل قرآن کریم حفظ کا پروگرام — ماہر حفاظ کی نگرانی میں۔",
              icon: BookOpen,
              gradient: "from-emerald-500 to-teal-600",
              iconBg: "bg-emerald-100",
              iconColor: "text-emerald-600",
              glow: "shadow-emerald-100",
            },
            {
              title: "Nazra & Qaida",
              urdu: "شعبہ ناظرہ و قاعدہ",
              desc: "Quranic recitation and Qaida (foundational reading) for beginners — the essential first step in Islamic learning.",
              urduDesc: "قرآن کریم ناظرہ اور قاعدہ — اسلامی تعلیم کی بنیادی پہلی سیڑھی۔",
              icon: Book,
              gradient: "from-violet-500 to-purple-600",
              iconBg: "bg-violet-100",
              iconColor: "text-violet-600",
              glow: "shadow-violet-100",
            },
            {
              title: "Alima Course (5 Years)",
              urdu: "شعبہ عربی — عالمہ کورس",
              desc: "Comprehensive 5-year Dars-e-Nizami: Arabic, Fiqh, Hadith, Tafsir & Islamic sciences. Admission after examination.",
              urduDesc: "عالمہ اول تا پنجم — ۵ سالہ کورس۔ نوٹ: داخلہ امتحان کے بعد ہی لیا جائے گا۔",
              icon: GraduationCap,
              gradient: "from-amber-500 to-orange-600",
              iconBg: "bg-amber-100",
              iconColor: "text-amber-600",
              glow: "shadow-amber-100",
              note: "Admission after test",
            },
          ].map((dept, idx) => (
            <motion.div key={idx} {...fadeUp(idx * 0.12)}>
              <div className={cn("group relative bg-white rounded-3xl border border-border/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden h-full shadow-lg", dept.glow)}>
                <div className={cn("absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r rounded-t-3xl", dept.gradient)} />
                <div className={cn("inline-flex p-4 rounded-2xl mb-5", dept.iconBg)}>
                  <dept.icon className={cn("h-8 w-8", dept.iconColor)} />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-1">{dept.title}</h3>
                <p className="font-urdu text-accent text-lg mb-4 leading-relaxed" dir="rtl">{dept.urdu}</p>
                <p className="text-muted-foreground leading-relaxed text-sm mb-3">{dept.desc}</p>
                <p className="font-urdu text-muted-foreground text-sm leading-loose" dir="rtl">{dept.urduDesc}</p>
                {dept.note && (
                  <div className="mt-4 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-amber-700 text-xs font-semibold">{dept.note}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          QUICK ACCESS — Vibrant grid
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-10">
          <motion.h2 {...fadeUp()} className="text-3xl md:text-4xl font-serif font-bold text-primary">Quick Access</motion.h2>
          <motion.p {...fadeUp(0.1)} className="font-urdu text-xl text-accent mt-2" dir="rtl">فوری رسائی</motion.p>
          <motion.div {...fadeUp(0.15)} className="h-1 w-16 bg-accent rounded-full mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Prayer Times", urdu: "نماز کے اوقات", icon: Clock, href: "/prayer-times", gradient: "from-teal-400 to-cyan-600", bg: "bg-teal-50" },
            { label: "Dua & Hadith", urdu: "دعا و احادیث", icon: Book, href: "/knowledge", gradient: "from-violet-400 to-purple-600", bg: "bg-violet-50" },
            { label: "Courses", urdu: "کلاسز", icon: GraduationCap, href: "/courses", gradient: "from-emerald-400 to-green-600", bg: "bg-emerald-50" },
            { label: "Events", urdu: "تقریبات", icon: Calendar, href: "/events", gradient: "from-amber-400 to-orange-500", bg: "bg-amber-50" },
            { label: "Announcements", urdu: "اعلانات", icon: Bell, href: "/", gradient: "from-rose-400 to-red-500", bg: "bg-rose-50" },
            { label: "Teachers", urdu: "اساتذہ", icon: Users, href: "/teachers", gradient: "from-blue-400 to-indigo-600", bg: "bg-blue-50" },
          ].map((shortcut, idx) => (
            <motion.div key={idx} {...fadeUp(idx * 0.07)}>
              <Link href={shortcut.href}>
                <div className={cn("group flex flex-col items-center p-5 rounded-2xl border border-border/30 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer text-center", shortcut.bg)}>
                  <div className={cn("p-3.5 rounded-2xl mb-3 text-white bg-gradient-to-br shadow-md group-hover:scale-110 transition-transform duration-300", shortcut.gradient)}>
                    <shortcut.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-foreground">{shortcut.label}</span>
                  <span className="text-xs font-urdu text-muted-foreground mt-1" dir="rtl">{shortcut.urdu}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT THE MADRASA — From flyer description
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div {...fadeLeft()} className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-2xl min-h-[400px]">
            <img src={banner2} alt="Students studying" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20">
                <p className="text-white font-serif text-lg italic mb-2">"Knowledge is a light that Allah throws into the heart."</p>
                <p className="text-accent text-sm font-semibold">— Imam Malik (RA)</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-3 grid grid-cols-1 gap-4">
            <motion.div {...fadeUp(0.1)}>
              <div className="bg-primary text-primary-foreground rounded-3xl p-8">
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">About the Madrasa</h2>
                <p className="text-primary-foreground/85 leading-relaxed mb-4 text-sm">
                  Established in 1995 by <strong className="text-accent">Mufti Imamuddin Jaami'i</strong>, Jamia Islamia Ehya-ul-Uloom Niswa is a girls' Islamic institution in Hasan Nagar, Hyderabad. With over 150 enrolled students, 15 Hafiz-ul-Quran, and 9 Alima graduates, the Jamia stands as a beacon of Islamic education for Muslim women in Telangana.
                </p>
                <p className="font-urdu text-accent text-lg leading-loose" dir="rtl">
                  ۱۹۹۵ء میں قائم، یہ ادارہ ۱۵۰ سے زائد طالبات، ۱۵ حافظاتِ قرآن اور ۹ فارغ التحصیل عالمات کے ساتھ تلنگانہ میں اسلامی تعلیم کا ایک روشن مرکز ہے۔
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: BookOpen, title: "Sacred Knowledge", desc: "Quran, Hadith & Fiqh", ur: "قرآن، حدیث و فقہ", color: "bg-emerald-500", bg: "bg-emerald-50 border-emerald-100" },
                { icon: ShieldCheck, title: "Character Building", desc: "Taqwa & Akhlaq", ur: "تقویٰ اور اخلاق", color: "bg-amber-500", bg: "bg-amber-50 border-amber-100" },
                { icon: Globe, title: "Ummah Service", desc: "Leaders & Scholars", ur: "علماء اور قائدین", color: "bg-violet-500", bg: "bg-violet-50 border-violet-100" },
              ].map((item, i) => (
                <motion.div key={i} {...fadeUp(0.2 + i * 0.1)}>
                  <div className={cn("rounded-2xl border p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-300", item.bg)}>
                    <div className={cn("inline-flex p-3 rounded-xl text-white mb-3", item.color)}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-foreground text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                    <p className="font-urdu text-xs text-accent mt-1" dir="rtl">{item.ur}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div {...fadeUp(0.4)}>
              <div className="bg-accent/10 border border-accent/20 rounded-3xl p-6 font-urdu" dir="rtl">
                <Flame className="h-5 w-5 text-accent mb-2 ml-auto" />
                <p className="text-lg text-foreground leading-loose">
                  اسلام علم و معرفت کا مذہب ہے۔ جامعہ اسلامیہ احیاء العلوم نسواں ۱۹۹۵ء سے مسلمان لڑکیوں کو اعلیٰ معیار کی دینی تعلیم فراہم کر رہا ہے۔ ہم مستحق طالبات کو فیس میں رعایت دیتے ہیں تاکہ کوئی بھی محروم نہ رہے۔
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHY CHOOSE US
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <motion.div {...fadeUp()}>
            <Badge className="bg-accent/15 text-accent border-accent/30 mb-4 text-sm px-4 py-1.5">Our Strengths</Badge>
          </motion.div>
          <motion.h2 {...fadeUp(0.1)} className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
            Why Choose Ehya Ul Uloom Niswa?
          </motion.h2>
          <motion.p {...fadeUp(0.15)} className="font-urdu text-2xl text-accent" dir="rtl">
            ہم احیاء العلوم نسواں کا انتخاب کیوں کریں؟
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="h-1 w-16 bg-accent rounded-full mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Expert Female Faculty",
              urdu: "ماہر معلمات",
              desc: "Qualified female Alimas lead our institution — over 5 dedicated teachers — creating a safe and dedicated learning environment for girls.",
              urduDesc: "مستند عالمات ہمارے ادارے کی رہنمائی کرتی ہیں — ۵ سے زائد مخلص اساتذہ — طالبات کے لیے محفوظ ماحول فراہم کرتی ہیں۔",
              icon: Users,
              gradient: "from-emerald-500 to-teal-600",
              glow: "shadow-emerald-200",
              iconBg: "bg-emerald-100",
              iconColor: "text-emerald-600",
            },
            {
              title: "Holistic Character Building",
              urdu: "جامع تربیت",
              desc: "Beyond academics — we nurture Tarbiyah, Taqwa, and Akhlaq so every student becomes a role model for her family and community.",
              urduDesc: "تعلیم کے ساتھ ساتھ تربیت، تقویٰ اور اخلاق پر خصوصی توجہ — ہر طالبہ اپنے خاندان کی نمونہ بنے۔",
              icon: Sparkles,
              gradient: "from-violet-500 to-purple-600",
              glow: "shadow-violet-200",
              iconBg: "bg-violet-100",
              iconColor: "text-violet-600",
            },
            {
              title: "Support for Deserving Students",
              urdu: "مستحق طالبات کی مدد",
              desc: "Fee concessions are available for genuinely poor students. We believe no deserving girl should be denied Islamic education.",
              urduDesc: "غریب طالبات کے لیے فیس میں رعایت دستیاب ہے۔ کوئی بھی مستحق طالبہ تعلیم سے محروم نہ رہے۔",
              icon: Heart,
              gradient: "from-rose-500 to-pink-600",
              glow: "shadow-rose-200",
              iconBg: "bg-rose-100",
              iconColor: "text-rose-600",
            },
          ].map((reason, idx) => (
            <motion.div key={idx} {...fadeUp(idx * 0.12)}>
              <div className={cn("group relative bg-white rounded-3xl border border-border/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden h-full shadow-lg", reason.glow)}>
                <div className={cn("absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r rounded-t-3xl", reason.gradient)} />
                <div className={cn("inline-flex p-4 rounded-2xl mb-5", reason.iconBg)}>
                  <reason.icon className={cn("h-8 w-8", reason.iconColor)} />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-1">{reason.title}</h3>
                <p className="font-urdu text-accent text-lg mb-4 leading-relaxed" dir="rtl">{reason.urdu}</p>
                <p className="text-muted-foreground leading-relaxed text-sm mb-3">{reason.desc}</p>
                <p className="font-urdu text-muted-foreground text-sm leading-loose" dir="rtl">{reason.urduDesc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOUNDER TRIBUTE
      ═══════════════════════════════════════════ */}
      <section className="mb-20 relative rounded-[2rem] overflow-hidden">
        <div className="absolute inset-0">
          <img src={banner3} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/97 to-primary/90" />
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full -mr-40 -mt-40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full -ml-40 -mb-40 blur-3xl" />

        <div className="relative z-10 p-10 md:p-16">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-4 space-y-6">
              <div className="inline-flex p-3 bg-accent/20 rounded-2xl border border-accent/30">
                <Sparkles className="h-8 w-8 text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                A Legacy of Simplicity & Dedication
              </h2>
              <div className="w-12 h-1 bg-accent rounded-full" />
              <blockquote className="text-lg text-white/80 font-serif italic border-l-2 border-accent pl-4">
                "My only goal is to serve the Ummah and preserve the light of knowledge for future generations."
              </blockquote>
              <div>
                <p className="text-white font-bold text-lg">Mufti Imamuddin Jaami'i</p>
                <p className="text-accent font-medium">Founder & Visionary · Est. 1995</p>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-10 shadow-2xl">
                <p className="text-lg text-primary-foreground/90 leading-relaxed mb-6">
                  Founded by <span className="font-bold text-accent">Mufti Imamuddin Jaami'i</span> in 1995,
                  Jamia Islamia Ehya-ul-Uloom Niswa is the fruit of a lifetime of dedication. Despite humble village origins
                  and limited means, he traveled across multiple states to master Islamic sciences.
                  Under his vision, the Jamia has produced <span className="text-accent font-bold">15 Hafiz-ul-Quran</span> and
                  <span className="text-accent font-bold"> 9 Alima graduates</span>, with over 150 students currently enrolled.
                </p>
                <div className="h-px bg-white/10 mb-6" />
                <div className="font-urdu space-y-3" dir="rtl">
                  <p className="text-2xl text-accent font-bold leading-loose">خدمتِ امت اور سادگی کا نمونہ</p>
                  <p className="text-lg text-primary-foreground/85 leading-loose">
                    مفتی امام الدین جمیعی کی زندگی سادگی، تقویٰ اور انتھک محنت کی روشن مثال ہے۔ ۱۹۹۵ء میں اس ادارے کی بنیاد رکھ کر انہوں نے امتِ مسلمہ کی خدمت کا بیڑا اٹھایا۔ اب تک ۱۵ طالبات قرآن مجید حفظ کر چکی ہیں اور ۹ طالبات شعبہ عالمیت سے فارغ التحصیل ہوئی ہیں۔
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEE STRUCTURE CTA
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <motion.div {...fadeUp()} className="relative rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-accent to-amber-600" />
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjxwYXRoIGQ9Ik0zMCAzMG0tMjggMGEyOCAyOCAwIDEgMCA1NiAwYTI4IDI4IDAgMSAwLTU2IDB6Ii8+PC9nPjwvc3ZnPg==')]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-2xl" />

          <div className="relative z-10 grid md:grid-cols-2">
            <div className="p-10 md:p-14">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
                <IndianRupee className="h-4 w-4 text-white" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Admissions Open</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                Fee Structure<br />& Admissions
              </h2>
              <p className="font-urdu text-2xl text-white/90 mb-5 leading-relaxed" dir="rtl">
                فیس اور داخلے کی معلومات
              </p>
              <p className="text-white/85 leading-relaxed mb-2">
                Our programmes are offered at an accessible fee. Contact us for the current schedule.
                Fee concessions available for genuinely poor families.
              </p>
              <p className="font-urdu text-white/80 text-base leading-relaxed" dir="rtl">
                واقعی غریب گھرانوں کے لیے فیس میں رعایت دستیاب ہے۔
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border-l border-white/20 p-10 md:p-14 flex flex-col justify-center gap-5">
              {[
                { icon: BookOpen, text: "Hifz, Nazra, Qaida & Alima Course", ur: "حفظ، ناظرہ، قاعدہ اور عالمہ کورس" },
                { icon: Clock, text: "Mon–Sat · 9 AM – 4 PM", ur: "پیر تا ہفتہ · صبح ۹ تا شام ۴" },
                { icon: ShieldCheck, text: "Fee concession for poor students", ur: "غریب طالبات کے لیے فیس میں رعایت" },
              ].map((pt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-lg p-2 shrink-0">
                    <pt.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{pt.text}</p>
                    <p className="font-urdu text-white/75 text-xs mt-0.5" dir="rtl">{pt.ur}</p>
                  </div>
                </div>
              ))}

              <div className="flex flex-col gap-3 pt-2">
                <Link href="/fees">
                  <Button size="lg" className="bg-white text-amber-600 hover:bg-white/90 font-bold shadow-lg w-full hover:-translate-y-0.5 transition-all">
                    <IndianRupee className="h-4 w-4 mr-2" />
                    View Fee Details
                  </Button>
                </Link>
                <a href="tel:9849132838" className="w-full">
                  <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/15 font-bold w-full hover:-translate-y-0.5 transition-all">
                    <Phone className="h-4 w-4 mr-2" />
                    Call: 9849132838
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          CAMPUS LIFE
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-10">
          <motion.h2 {...fadeUp()} className="text-3xl md:text-4xl font-serif font-bold text-primary">Campus Life</motion.h2>
          <motion.p {...fadeUp(0.1)} className="font-urdu text-xl text-accent mt-2" dir="rtl">کیمپس کی زندگی</motion.p>
          <motion.p {...fadeUp(0.15)} className="text-muted-foreground mt-2">Glimpses into our vibrant Islamic learning environment.</motion.p>
          <motion.div {...fadeUp(0.2)} className="h-1 w-16 bg-accent rounded-full mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {[
            { src: libraryImg, title: "Comprehensive Library", urdu: "ادارے کی لائبریری", badge: "Library" },
            { src: activityImg, title: "Islamic Environment", urdu: "اسلامی ماحول", badge: "Campus" },
          ].map((img, i) => (
            <motion.div key={i} {...fadeUp(i * 0.15)}>
              <div className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 aspect-video border border-border/30">
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-white border-0 font-semibold">{img.badge}</Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-serif text-xl font-bold">{img.title}</p>
                  <p className="text-accent font-urdu text-base mt-1" dir="rtl">{img.urdu}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ANNOUNCEMENTS
      ═══════════════════════════════════════════ */}
      <section className="mb-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.h2 {...fadeUp()} className="text-3xl md:text-4xl font-serif font-bold text-primary">Latest Announcements</motion.h2>
            <motion.p {...fadeUp(0.1)} className="font-urdu text-xl text-accent mt-1" dir="rtl">تازہ اعلانات</motion.p>
            <motion.div {...fadeUp(0.15)} className="h-1 w-16 bg-accent rounded-full mt-4" />
          </div>
          <Link href="/events">
            <Button variant="ghost" className="text-primary font-semibold hover:text-accent gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-muted rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {announcements?.length === 0 ? (
              <div className="col-span-full text-center py-16 bg-secondary/30 rounded-3xl border border-dashed border-border">
                <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">No announcements at the moment.</p>
              </div>
            ) : (
              announcements?.map((announcement, idx) => (
                <motion.div key={announcement.id} {...fadeUp(idx * 0.1)}>
                  <Card className="group border-border/40 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 rounded-2xl overflow-hidden h-full">
                    <div className="h-1.5 bg-gradient-to-r from-primary to-accent" />
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 text-sm text-accent font-semibold mb-2">
                        <Calendar className="h-4 w-4" />
                        {announcement.date ? format(new Date(announcement.date), 'MMMM d, yyyy') : 'Recent'}
                      </div>
                      <CardTitle className="font-serif text-lg text-primary leading-snug group-hover:text-accent transition-colors">
                        {announcement.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-3 leading-relaxed text-sm">
                        {announcement.content}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        )}
      </section>

    </Layout>
  );
}
