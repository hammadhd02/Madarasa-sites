import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowRight, Phone, MapPin, Star, Award, Users,
  BookOpen, IndianRupee, CheckCircle2, ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import banner1 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.05_PM_1768891259021.jpeg";
import banner2 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.06_PM_1768891259022.jpeg";
import banner3 from "@assets/IMG_20260119_132242_1768813893243.jpg";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
});

export default function Home() {
  return (
    <Layout>

      {/* ── ADMISSIONS BANNER ── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-xl overflow-hidden mb-4 shadow-md"
        data-testid="banner-admissions-open"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary" />
        <div className="relative z-10 py-3 px-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
            </span>
            <span className="text-white font-bold text-sm uppercase tracking-wider">Admissions Open!</span>
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="font-urdu text-white text-base font-bold" dir="rtl">
            داخلے جاری ہیں — شائقین اولیائے طالبات عجلت فرمائیں
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <div className="flex gap-2">
            <Link href="/fees">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border border-white/30 font-bold rounded-full px-3 h-7 text-xs">
                <IndianRupee className="h-3 w-3 mr-1" /> Fees
              </Button>
            </Link>
            <a href="tel:9849132838">
              <Button size="sm" className="bg-white text-primary hover:bg-white/90 font-bold rounded-full px-3 h-7 text-xs shadow">
                <Phone className="h-3 w-3 mr-1" /> Call
              </Button>
            </a>
          </div>
        </div>
      </motion.div>

      {/* ── HERO + STATS combined ── */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl mb-6">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img src={banner1} alt="Madrasa" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/97 via-primary/88 to-primary/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
        </div>
        <div className="absolute top-4 right-5 text-white/5 text-[8rem] font-urdu select-none pointer-events-none leading-none" dir="rtl">﷽</div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-0">
          {/* Left: identity */}
          <div className="px-8 md:px-12 pt-10 pb-6">
            <motion.div {...fadeUp(0)} className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-accent/25 backdrop-blur-sm px-4 py-1.5 rounded-full border border-accent/40 text-xs font-bold text-accent uppercase tracking-widest">
                <Star className="h-3 w-3 fill-accent" /> Est. 1995
              </span>
              <span className="inline-flex items-center bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20 text-xs text-white/85 font-semibold">
                Regd. No. 5598/96
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="text-4xl md:text-6xl font-serif font-bold text-white leading-[1.1] mb-2">
              Ehya Ul<br /><span className="text-accent">Uloom Niswa</span>
            </motion.h1>

            <motion.p {...fadeUp(0.18)} className="font-urdu text-2xl md:text-3xl text-white/90 leading-relaxed mb-4" dir="rtl">
              جامعہ اسلامیہ احیاء العلوم (نسواں)
            </motion.p>

            {/* Hadith */}
            <motion.div {...fadeUp(0.24)} className="bg-white/10 backdrop-blur-sm border border-accent/30 rounded-xl px-5 py-3 mb-4 max-w-lg">
              <p className="font-urdu text-accent text-lg leading-loose font-bold" dir="rtl">
                «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»
              </p>
              <p className="text-white/65 text-xs mt-0.5 italic">"The best of you are those who learn the Quran and teach it." — Sahih Bukhari</p>
            </motion.div>

            <motion.div {...fadeUp(0.28)} className="flex items-start gap-2 text-white/65 text-xs mb-5">
              <MapPin className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
              <span>Hasan Nagar, Ranga Reddy Dist., Telangana (Hyderabad) — 500052</span>
            </motion.div>

            <motion.div {...fadeUp(0.32)} className="flex flex-wrap gap-3 mb-5">
              <Link href="/courses">
                <Button className="bg-accent hover:bg-accent/90 text-white font-bold px-6 py-5 rounded-xl shadow-lg shadow-accent/30 hover:-translate-y-0.5 transition-all">
                  Our Courses <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-white/35 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-6 py-5 rounded-xl font-bold transition-all hover:-translate-y-0.5">
                  Contact Us
                </Button>
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.36)} className="flex gap-5">
              <a href="tel:9849132838" className="inline-flex items-center gap-1.5 text-white/60 hover:text-accent transition-colors text-xs font-medium">
                <Phone className="h-3.5 w-3.5" /> 9849132838
              </a>
              <a href="tel:9701013912" className="inline-flex items-center gap-1.5 text-white/60 hover:text-accent transition-colors text-xs font-medium">
                <Phone className="h-3.5 w-3.5" /> 9701013912
              </a>
            </motion.div>
          </div>

          {/* Right: stats + image stack */}
          <div className="hidden lg:flex flex-col gap-3 p-6 justify-center">
            {/* Stats 2×2 */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { num: "30+", label: "Years of Excellence", urdu: "برس کا تجربہ", gradient: "from-emerald-500 to-teal-600" },
                { num: "150+", label: "Students Enrolled", urdu: "طالبات زیرِ تعلیم", gradient: "from-violet-500 to-purple-600" },
                { num: "15+", label: "Hafiz-ul-Quran", urdu: "حافظاتِ قرآن", gradient: "from-amber-500 to-orange-600" },
                { num: "9+", label: "Alima Graduates", urdu: "فارغ التحصیل عالمات", gradient: "from-rose-500 to-pink-600" },
              ].map((s, i) => (
                <motion.div key={i} {...fadeUp(0.15 + i * 0.07)}
                  className="relative rounded-2xl overflow-hidden text-center py-4 px-3 shadow-lg"
                >
                  <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", s.gradient)} />
                  <div className="relative z-10 text-white">
                    <div className="text-2xl font-serif font-bold">{s.num}</div>
                    <div className="text-xs font-semibold opacity-90 leading-tight mt-0.5">{s.label}</div>
                    <div className="font-urdu text-xs opacity-70 mt-0.5" dir="rtl">{s.urdu}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Image */}
            <motion.div {...fadeUp(0.4)} className="relative rounded-2xl overflow-hidden h-32 shadow-lg opacity-60">
              <img src={banner2} alt="" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>

        {/* Mobile stats strip */}
        <div className="lg:hidden relative z-10 grid grid-cols-4 border-t border-white/10">
          {[
            { num: "30+", label: "Years" },
            { num: "150+", label: "Students" },
            { num: "15+", label: "Hafiz" },
            { num: "9+", label: "Alima" },
          ].map((s, i) => (
            <div key={i} className="text-center py-4 border-r border-white/10 last:border-r-0">
              <div className="text-xl font-serif font-bold text-accent">{s.num}</div>
              <div className="text-xs text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DEPARTMENTS + CONTACT combined ── */}
      <section className="grid lg:grid-cols-3 gap-5 mb-6">

        {/* Departments — 3 compact cards */}
        {[
          {
            num: "١",
            title: "Hifz with Tajweed",
            urdu: "شعبہ حفظ بالتجوید",
            note: "Full Quran memorisation with Tajweed rules.",
            noteUrdu: "قرآن مجید کا مکمل حفظ بالتجوید۔",
            gradient: "from-emerald-500 to-teal-600",
            border: "border-emerald-100",
            bg: "bg-emerald-50/60",
          },
          {
            num: "٢",
            title: "Nazra & Qaida",
            urdu: "شعبہ ناظرہ و قاعدہ",
            note: "Foundational Quran reading for all ages.",
            noteUrdu: "قاعدہ و ناظرہ — ابتدائی طالبات کے لیے۔",
            gradient: "from-violet-500 to-purple-600",
            border: "border-violet-100",
            bg: "bg-violet-50/60",
          },
          {
            num: "٣",
            title: "Alima Course (5 Yrs)",
            urdu: "شعبہ عربی — عالمہ کورس",
            note: "5-year Islamic scholarship. Admission after exam.",
            noteUrdu: "پانچ سالہ کورس — داخلہ بعد از امتحان۔",
            gradient: "from-amber-500 to-orange-600",
            border: "border-amber-100",
            bg: "bg-amber-50/60",
          },
        ].map((dept, idx) => (
          <motion.div key={idx} {...fadeUp(idx * 0.1)}>
            <div className={cn(
              "relative rounded-2xl border p-5 h-full shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300",
              dept.border, dept.bg
            )}>
              <div className={cn("absolute top-0 left-0 right-0 h-1 bg-gradient-to-r rounded-t-2xl", dept.gradient)} />
              <div className="flex items-center gap-3 mb-3">
                <div className={cn("inline-flex items-center justify-center w-9 h-9 rounded-xl text-white text-xl font-bold font-urdu shrink-0 bg-gradient-to-br shadow", dept.gradient)}>
                  {dept.num}
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-primary leading-tight">{dept.title}</h3>
                  <p className="font-urdu text-accent text-sm leading-snug" dir="rtl">{dept.urdu}</p>
                </div>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed mb-1">{dept.note}</p>
              <p className="font-urdu text-muted-foreground text-xs leading-relaxed" dir="rtl">{dept.noteUrdu}</p>
              <div className="mt-3 pt-3 border-t border-border/25">
                <Link href="/courses">
                  <span className="text-xs font-semibold text-accent hover:underline cursor-pointer flex items-center gap-0.5">
                    Details <ChevronRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ── INFO ROW: Admission note + Contact + Fees ── */}
      <motion.div {...fadeUp(0.2)} className="grid md:grid-cols-3 gap-4 mb-2">

        {/* Admission note */}
        <div className="bg-accent/8 border border-accent/20 rounded-2xl px-5 py-4 flex gap-3 items-start">
          <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground mb-0.5">Admission Note</p>
            <p className="text-xs text-muted-foreground leading-relaxed">Alima Course admission granted only after a qualifying examination.</p>
            <p className="font-urdu text-accent text-sm mt-1 leading-loose" dir="rtl">عالمہ کورس میں داخلہ بعد از امتحان۔</p>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-primary/5 border border-primary/15 rounded-2xl px-5 py-4">
          <p className="text-sm font-bold text-primary mb-2 flex items-center gap-1.5">
            <Phone className="h-4 w-4" /> Contact Us · <span className="font-urdu text-accent">رابطہ کریں</span>
          </p>
          <a href="tel:9849132838" className="block text-sm text-foreground hover:text-accent transition-colors font-medium mb-1">9849132838</a>
          <a href="tel:9701013912" className="block text-sm text-foreground hover:text-accent transition-colors font-medium mb-2">9701013912</a>
          <p className="text-xs text-muted-foreground flex items-start gap-1">
            <MapPin className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
            Hasan Nagar, Hyderabad — 500052
          </p>
        </div>

        {/* Fee CTA */}
        <div className="relative rounded-2xl overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-accent" />
          <div className="relative z-10 px-5 py-4 h-full flex flex-col justify-between">
            <div>
              <p className="text-white font-bold text-sm mb-0.5 flex items-center gap-1.5">
                <IndianRupee className="h-4 w-4" /> Fee Structure
              </p>
              <p className="font-urdu text-white/90 text-base leading-relaxed" dir="rtl">فیس اور داخلے کی معلومات</p>
              <p className="text-white/80 text-xs mt-1">Concessions available for deserving students.</p>
              <p className="font-urdu text-white/80 text-xs mt-0.5" dir="rtl">مستحق طالبات کے لیے رعایت دستیاب ہے۔</p>
            </div>
            <Link href="/fees">
              <Button size="sm" className="mt-3 bg-white text-accent hover:bg-white/90 font-bold rounded-full px-4 text-xs shadow w-full">
                View Fee Structure <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
        </div>

      </motion.div>

    </Layout>
  );
}
