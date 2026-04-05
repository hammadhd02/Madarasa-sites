import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnnouncements, useDailyInspirations } from "@/hooks/use-madrasa";
import { Link } from "wouter";
import {
  ArrowRight, Calendar, Clock, Users, GraduationCap, ClipboardCheck,
  Book, Bell, Sparkles, BookOpen, ShieldCheck, IndianRupee, Phone,
  Star, Award, Heart, Flame, Globe, ChevronRight, CheckCircle2,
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
  const { data: inspirations } = useDailyInspirations();

  return (
    <Layout>

      {/* ══════════════════════════════════════════
          TOP BANNER — Admissions Open
      ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative rounded-2xl overflow-hidden mb-5 shadow-lg"
        data-testid="banner-admissions-open"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary" />
        <div className="relative z-10 py-3.5 px-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
          <span className="flex items-center gap-2 shrink-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
            </span>
            <span className="text-white font-bold text-sm md:text-base uppercase tracking-wider">
              Admissions Open!
            </span>
          </span>
          <span className="hidden sm:block text-white/40">|</span>
          <span className="font-urdu text-white text-base md:text-lg font-bold leading-relaxed" dir="rtl">
            داخلے جاری ہیں — شائقین اولیائے طالبات عجلت فرمائیں
          </span>
          <span className="hidden sm:block text-white/40">|</span>
          <div className="flex gap-2 shrink-0">
            <Link href="/fees">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border border-white/30 font-bold rounded-full px-4 h-8 text-xs">
                <IndianRupee className="h-3 w-3 mr-1" /> Fee Structure
              </Button>
            </Link>
            <a href="tel:9849132838">
              <Button size="sm" className="bg-white text-primary hover:bg-white/90 font-bold rounded-full px-4 h-8 text-xs shadow">
                <Phone className="h-3 w-3 mr-1" /> Call Now
              </Button>
            </a>
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          MADRASA TITLE PAGE
      ══════════════════════════════════════════ */}
      <motion.div
        {...fadeUp(0)}
        className="relative rounded-3xl overflow-hidden mb-6 shadow-2xl"
        data-testid="madrasa-title-card"
      >
        {/* Background layers */}
        <div className="absolute inset-0">
          <img src={banner1} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/97 via-primary/93 to-primary/85" />
        </div>
        {/* Decorative glow orbs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/8 rounded-full -ml-24 -mb-24 blur-2xl pointer-events-none" />
        {/* Bismillah watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="font-urdu text-white/[0.03] text-[12rem] leading-none">﷽</span>
        </div>

        <div className="relative z-10 px-8 md:px-16 py-10 md:py-14">
          <div className="flex flex-col items-center text-center">

            {/* Star divider top */}
            <motion.div {...fadeUp(0.05)} className="flex items-center gap-3 mb-6">
              <div className="h-px w-16 bg-accent/50" />
              <Star className="h-4 w-4 text-accent fill-accent" />
              <div className="h-px w-16 bg-accent/50" />
            </motion.div>

            {/* Big Urdu title */}
            <motion.h1 {...fadeUp(0.1)} className="font-urdu text-4xl md:text-6xl font-bold text-white leading-[1.6] mb-2" dir="rtl">
              جامعہ اسلامیہ احیاء العلوم (نسواں)
            </motion.h1>

            {/* English title */}
            <motion.p {...fadeUp(0.15)} className="font-serif text-xl md:text-3xl font-bold text-accent tracking-wide mb-4">
              Jamia Islamia Ehya-ul-Uloom Niswa
            </motion.p>

            {/* Regd & Est. badges */}
            <motion.div {...fadeUp(0.2)} className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/85 text-sm font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm">
                Regd. No. 5598/96
              </span>
              <span className="inline-flex items-center gap-1.5 bg-accent/20 border border-accent/40 text-accent text-sm font-bold px-4 py-1.5 rounded-full">
                <Star className="h-3 w-3 fill-accent" /> Est. 1995
              </span>
              <span className="font-urdu inline-flex items-center bg-white/10 border border-white/20 text-white/85 text-sm px-4 py-1.5 rounded-full backdrop-blur-sm">
                بانی: مفتی امام الدین جمیعی
              </span>
            </motion.div>

            {/* Divider */}
            <motion.div {...fadeUp(0.22)} className="flex items-center gap-3 mb-6 w-full max-w-sm">
              <div className="h-px flex-1 bg-accent/30" />
              <BookOpen className="h-4 w-4 text-accent" />
              <div className="h-px flex-1 bg-accent/30" />
            </motion.div>

            {/* Address & phones */}
            <motion.div {...fadeUp(0.25)} className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
              <div className="flex items-center gap-2 text-white/75 text-sm">
                <Globe className="h-4 w-4 text-accent shrink-0" />
                <span>Hasan Nagar, Ranga Reddy Dist., Telangana — 500052</span>
              </div>
              <div className="flex items-center gap-4">
                <a href="tel:9849132838" className="flex items-center gap-1.5 text-white/75 hover:text-accent transition-colors text-sm font-medium">
                  <Phone className="h-3.5 w-3.5" /> 9849132838
                </a>
                <span className="text-white/30">·</span>
                <a href="tel:9701013912" className="flex items-center gap-1.5 text-white/75 hover:text-accent transition-colors text-sm font-medium">
                  <Phone className="h-3.5 w-3.5" /> 9701013912
                </a>
              </div>
            </motion.div>

            {/* Urdu address */}
            <motion.p {...fadeUp(0.28)} className="font-urdu text-white/60 text-sm leading-loose" dir="rtl">
              حسن نگر، ضلع رنگا ریڈی، تلنگانہ (حیدرآباد) — 500052
            </motion.p>

            {/* Bottom star divider */}
            <motion.div {...fadeUp(0.3)} className="flex items-center gap-3 mt-6">
              <div className="h-px w-16 bg-accent/50" />
              <Star className="h-4 w-4 text-accent fill-accent" />
              <div className="h-px w-16 bg-accent/50" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          TAARUF — جامعہ کا مختصر تعارف
      ══════════════════════════════════════════ */}
      <section className="mb-8">
        <motion.div {...fadeUp()} className="relative rounded-3xl overflow-hidden shadow-xl">
          <div className="bg-gradient-to-r from-primary to-primary/90 px-8 md:px-12 py-6 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-white">Introduction to the Institution</h2>
              <p className="font-urdu text-accent text-2xl md:text-3xl font-bold mt-1 leading-loose" dir="rtl">جامعہ کا مختصر تعارف</p>
            </div>
            <div className="font-urdu text-white/60 text-sm text-right leading-loose" dir="rtl">
              <p>حسن نگر، ضلع رنگا ریڈی، تلنگانہ (حیدرآباد)</p>
              <p className="text-accent text-xs">Regd. No. 5598/96</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-border/30 rounded-b-3xl">
            <div className="bg-accent/10 border-b border-accent/20 px-8 md:px-12 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
              <p className="font-urdu text-primary text-xl md:text-2xl font-bold leading-loose" dir="rtl">
                «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»
              </p>
              <p className="text-muted-foreground text-sm italic text-center md:text-right">
                "The best of you are those who learn the Quran and teach it." <br />
                <span className="text-accent font-semibold">— Sahih Bukhari</span>
              </p>
            </div>
            <div className="p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-10 items-start">
                <div className="font-urdu leading-[2.4] text-right" dir="rtl">
                  <p className="text-foreground text-base md:text-lg mb-4">
                    اسلام علم و معرفت کا مذہب ہے — ابتدا ہی سے اس نے حصول علم پر زور دیا۔ پہلی وحی جو نازل ہوئی وہ تعلیم و علم سے متعلق تھی۔ اسلام نے بلا تفریق مرد و عورت، امیر و غریب، شہری و دیہاتی — سب کے لیے علم حاصل کرنا ضروری قرار دیا ہے۔
                  </p>
                  <p className="text-foreground text-base md:text-lg mb-4">
                    ہمارے معاشرے میں لڑکیوں کی تعلیم کو نظرانداز کیا جاتا رہا ہے — حالانکہ جب مائیں خود تعلیم و تربیت سے آراستہ ہوں گی تبھی آنے والی نسلیں دین اور اخلاق کی دولت پا سکیں گی۔
                  </p>
                  <p className="text-foreground text-base md:text-lg mb-4">
                    اسی مقصد کے تحت <span className="text-accent font-bold">جامعہ اسلامیہ احیاء العلوم (نسواں)</span> کا قیام <span className="text-accent font-bold">1995ء</span> میں حسن نگر، رنگا ریڈی، حیدرآباد میں عمل میں آیا۔ بانی جامعہ <span className="text-accent font-bold">مفتی امام الدین جمیعی</span> نے اپنی ساری زندگی خدمتِ دین کے لیے وقف کر دی۔
                  </p>
                  <p className="text-foreground text-base md:text-lg">
                    الحمدللہ، جامعہ میں متعدد مستند معلمات اسلامی علوم کی تعلیم و تربیت دے رہی ہیں۔ اب تک تقریباً <span className="text-accent font-bold">۱۵ طالبات</span> حفظِ قرآن مجید کی سعادت حاصل کر چکی ہیں اور <span className="text-accent font-bold">۹ طالبات</span> شعبہ عالمیہ سے فراغت پا چکی ہیں۔
                  </p>
                </div>
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { num: "۱۵۰+", label: "طالبات زیرِ تعلیم", en: "Students", gradient: "from-emerald-500 to-teal-600" },
                      { num: "۱۵+", label: "حافظاتِ قرآن", en: "Hafiz", gradient: "from-violet-500 to-purple-600" },
                      { num: "۹+", label: "فارغ عالمات", en: "Alima", gradient: "from-amber-500 to-orange-600" },
                    ].map((s, i) => (
                      <motion.div key={i} {...fadeUp(0.1 + i * 0.08)} className="relative rounded-2xl overflow-hidden text-center py-5 px-2 shadow-md">
                        <div className={cn("absolute inset-0 bg-gradient-to-br", s.gradient)} />
                        <div className="relative z-10 text-white">
                          <div className="font-urdu text-2xl font-bold">{s.num}</div>
                          <div className="font-urdu text-xs opacity-85 mt-0.5 leading-snug">{s.label}</div>
                          <div className="text-[10px] opacity-60 mt-0.5 uppercase tracking-wide">{s.en}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="bg-primary/5 rounded-2xl border border-primary/10 p-5">
                    <p className="font-urdu text-primary font-bold text-lg mb-4 text-right" dir="rtl">شعبہ جات میں داخلہ مطلوب ہے:</p>
                    <div className="space-y-3">
                      {[
                        { num: "١", title: "شعبہ حفظ بالتجوید", note: "Hifz with Tajweed", color: "bg-emerald-500" },
                        { num: "٢", title: "شعبہ ناظرہ و قاعدہ", note: "Nazra & Qaida", color: "bg-violet-500" },
                        { num: "٣", title: "شعبہ عربی — عالمہ اول تا پنجم (۵ سالہ کورس)", note: "Alima Course · Admission after exam", color: "bg-amber-500" },
                      ].map((d, i) => (
                        <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-3 border border-border/20 shadow-sm">
                          <span className={cn("inline-flex items-center justify-center w-8 h-8 rounded-lg text-white font-bold text-sm shrink-0 font-urdu", d.color)}>
                            {d.num}
                          </span>
                          <div className="text-right flex-1" dir="rtl">
                            <p className="font-urdu text-foreground font-semibold text-sm leading-snug">{d.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 text-left" dir="ltr">{d.note}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 bg-accent/10 rounded-xl p-3 border border-accent/20">
                      <p className="font-urdu text-accent text-sm font-bold text-right leading-loose" dir="rtl">
                        نوٹ: عالمہ اول تا پنجم میں داخلے بعد از امتحان ہی لیے جائیں گے۔
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href="tel:9849132838" className="flex-1 flex items-center justify-center gap-2 bg-primary text-white rounded-xl py-3 px-4 font-bold text-sm hover:bg-primary/90 transition-colors shadow-sm">
                      <Phone className="h-4 w-4" /> 9849132838
                    </a>
                    <a href="tel:9701013912" className="flex-1 flex items-center justify-center gap-2 bg-accent text-white rounded-xl py-3 px-4 font-bold text-sm hover:bg-accent/90 transition-colors shadow-sm">
                      <Phone className="h-4 w-4" /> 9701013912
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          HERO — Full-bleed cinematic
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center rounded-3xl overflow-hidden mb-20 shadow-2xl">
        {/* Layered background */}
        <div className="absolute inset-0 z-0">
          <img src={banner1} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

        {/* Decorative Arabic calligraphy-style pattern top-right */}
        <div className="absolute top-6 right-6 text-white/5 text-[10rem] font-urdu select-none pointer-events-none leading-none" dir="rtl">
          ﷽
        </div>

        <div className="relative z-10 w-full px-8 md:px-16 py-20">
          <div className="max-w-3xl">
            <motion.div {...fadeUp(0)}>
              <div className="inline-flex items-center gap-2 bg-accent/25 backdrop-blur-sm px-5 py-2.5 rounded-full border border-accent/40 mb-8">
                <Star className="h-3.5 w-3.5 text-accent fill-accent" />
                <span className="text-sm font-bold text-accent uppercase tracking-widest">Est. 1995 · Hyderabad</span>
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] mb-4">
              Ehya Ul<br />
              <span className="text-accent">Uloom Niswa</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="font-urdu text-3xl md:text-4xl text-white/90 leading-relaxed mb-6" dir="rtl">
              جامعہ اسلامیہ احیاء العلوم نسواں
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed mb-10">
              Preserving the light of Iman, nurturing sacred knowledge, and shaping the future of the Ummah — one girl at a time.
            </motion.p>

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
          STATS STRIP
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: "30+", label: "Years of Excellence", urdu: "برس کا تجربہ", icon: Award, gradient: "from-emerald-500 to-teal-600" },
            { number: "150+", label: "Students Enrolled", urdu: "طالبات زیرِ تعلیم", icon: Users, gradient: "from-violet-500 to-purple-600" },
            { number: "4+", label: "Islamic Programmes", urdu: "اسلامی پروگرام", icon: BookOpen, gradient: "from-amber-500 to-orange-600" },
            { number: "100%", label: "Qualified Faculty", urdu: "مستند اساتذہ", icon: Star, gradient: "from-rose-500 to-pink-600" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.1)}
              className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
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
          WHY CHOOSE US — Bold gradient cards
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
              desc: "Qualified female Alimas lead our institution, creating a dedicated and comfortable environment for every girl.",
              urduDesc: "مستند عالمات ہمارے ادارے کی رہنمائی کرتی ہیں، طالبات کے لیے پرسکون ماحول فراہم کرتی ہیں۔",
              icon: Users,
              gradient: "from-emerald-500 to-teal-600",
              glow: "shadow-emerald-200",
              iconBg: "bg-emerald-100",
              iconColor: "text-emerald-600",
            },
            {
              title: "Holistic Character Building",
              urdu: "جامع تربیت",
              desc: "Beyond academics — we nurture Tarbiyah, Taqwa, and Akhlaq so every student becomes a role model.",
              urduDesc: "تعلیم کے ساتھ ساتھ تربیت، تقویٰ اور اخلاق پر خصوصی توجہ دی جاتی ہے۔",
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
              <div className={cn("group relative bg-white rounded-3xl border border-border/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 overflow-hidden h-full", "shadow-lg", reason.glow)}>
                {/* top color bar */}
                <div className={cn("absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r rounded-t-3xl", reason.gradient)} />
                {/* bg glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br from-primary to-accent rounded-3xl" />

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
          MISSION — Bento-style split layout
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Image */}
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

          {/* Right side bento blocks */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-4">
            <motion.div {...fadeUp(0.1)}>
              <div className="bg-primary text-primary-foreground rounded-3xl p-8">
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Our Mission</h2>
                <p className="text-primary-foreground/80 leading-relaxed mb-4">
                  Empowering the next generation of Muslim women with authentic Islamic knowledge, character, and purpose.
                </p>
                <p className="font-urdu text-accent text-xl leading-loose" dir="rtl">
                  ہمارا مشن: اگلی نسل کی مسلم خواتین کو اسلامی علم، کردار اور مقصد سے آراستہ کرنا۔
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
                  ہمارا مشن اعلیٰ معیار کی اسلامی تعلیم فراہم کرنا ہے۔ ہم مستحق طالبات کو فیس میں رعایت دیتے ہیں تاکہ کوئی بھی محروم نہ رہے۔
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOUNDER TRIBUTE — Cinematic dark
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
                "My only goal is to serve the Ummah and preserve the light of knowledge."
              </blockquote>
              <div>
                <p className="text-white font-bold text-lg">Mufti Imamuddin Jaami'i</p>
                <p className="text-accent font-medium">Founder & Visionary · 1995</p>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-10 shadow-2xl">
                <p className="text-lg text-primary-foreground/90 leading-relaxed mb-6">
                  Founded by <span className="font-bold text-accent">Mufti Imamuddin Jaami'i</span> in 1995,
                  Ehya Ul Uloom Niswa is the fruit of a lifetime of dedication. Despite humble village origins
                  and limited means, he traveled across multiple states, sacrificing personal comfort to master
                  Islamic sciences. His life embodies profound simplicity and an unwavering commitment to the Muslim Ummah.
                </p>
                <div className="h-px bg-white/10 mb-6" />
                <div className="font-urdu space-y-3" dir="rtl">
                  <p className="text-2xl text-accent font-bold leading-loose">خدمتِ امت اور سادگی کا نمونہ</p>
                  <p className="text-lg text-primary-foreground/85 leading-loose">
                    مفتی امام الدین جمیعی کی زندگی سادگی، تقویٰ اور انتھک محنت کی روشن مثال ہے۔ 1995 میں اس ادارے کی بنیاد رکھ کر انہوں نے امتِ مسلمہ کی خدمت کا بیڑا اٹھایا — محدود وسائل کے باوجود کئی ریاستوں کا سفر کیا اور اپنی پوری زندگی علمِ دین کے لیے وقف کر دی۔
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEE STRUCTURE CTA — Eye-catching split
      ═══════════════════════════════════════════ */}
      <section className="mb-20">
        <motion.div {...fadeUp()} className="relative rounded-3xl overflow-hidden shadow-2xl">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-accent to-amber-600" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNFY0aC00ek02IDM0di00SDR2NGgNdjJoNHY0aDJWNGg0di0ySDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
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
                { icon: BookOpen, text: "Hifz, Nazra, Dars-e-Nizami & more", ur: "حفظ، ناظرہ، درسِ نظامی اور مزید" },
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
          CAMPUS LIFE — Full-bleed image gallery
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
          ANNOUNCEMENTS — Colourful card grid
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


      {/* ══════════════════════════════════════════
          QUICK ACCESS — Bottom
      ══════════════════════════════════════════ */}
      <section className="mb-10">
        <div className="text-center mb-8">
          <motion.h2 {...fadeUp()} className="text-2xl md:text-3xl font-serif font-bold text-primary">Quick Access</motion.h2>
          <motion.p {...fadeUp(0.1)} className="font-urdu text-xl text-accent mt-1" dir="rtl">فوری رسائی</motion.p>
          <motion.div {...fadeUp(0.15)} className="h-1 w-14 bg-accent rounded-full mx-auto mt-3" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Prayer Times", urdu: "نماز کے اوقات", icon: Clock, href: "/prayer-times", gradient: "from-teal-400 to-cyan-600", bg: "bg-teal-50" },
            { label: "Dua & Hadith", urdu: "دعا و احادیث", icon: Book, href: "/knowledge", gradient: "from-violet-400 to-purple-600", bg: "bg-violet-50" },
            { label: "Courses", urdu: "کلاسز", icon: GraduationCap, href: "/courses", gradient: "from-emerald-400 to-green-600", bg: "bg-emerald-50" },
            { label: "Events", urdu: "تقریبات", icon: Calendar, href: "/events", gradient: "from-amber-400 to-orange-500", bg: "bg-amber-50" },
            { label: "Fee Structure", urdu: "فیس کا نظام", icon: IndianRupee, href: "/fees", gradient: "from-rose-400 to-red-500", bg: "bg-rose-50" },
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

      {/* ══════════════════════════════════════════
          BOTTOM — Fee Structure & Admissions CTA
      ══════════════════════════════════════════ */}
      <section className="mb-6">
        <motion.div {...fadeUp()} className="relative rounded-3xl overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-accent/80" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/15 rounded-full -mr-24 -mt-24 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full -ml-20 -mb-20 blur-2xl pointer-events-none" />

          <div className="relative z-10 grid md:grid-cols-2 gap-0">
            {/* Left — Admissions */}
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
              <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 mb-5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                </span>
                <span className="text-white text-xs font-bold uppercase tracking-widest">Admissions Open</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                Enrol Your Daughter Today
              </h3>
              <p className="font-urdu text-accent text-xl leading-loose mb-4" dir="rtl">
                اپنی بیٹی کا داخلہ آج ہی کروائیں
              </p>
              <p className="text-white/75 text-sm leading-relaxed mb-5">
                Admissions are now open for all departments — Hifz, Nazra & Qaida, and the 5-year Alima Course. Contact us to register.
              </p>
              <p className="font-urdu text-white/70 text-sm leading-loose mb-6" dir="rtl">
                تمام شعبہ جات میں داخلے جاری ہیں۔ رابطہ کریں اور اپنی بیٹی کا مستقبل روشن کریں۔
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="tel:9849132838">
                  <Button className="bg-accent hover:bg-accent/90 text-white font-bold rounded-xl px-6 shadow-lg shadow-accent/30 hover:-translate-y-0.5 transition-all">
                    <Phone className="h-4 w-4 mr-2" /> 9849132838
                  </Button>
                </a>
                <a href="tel:9701013912">
                  <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-bold rounded-xl px-6 hover:-translate-y-0.5 transition-all">
                    <Phone className="h-4 w-4 mr-2" /> 9701013912
                  </Button>
                </a>
              </div>
            </div>

            {/* Right — Fee Structure */}
            <div className="p-8 md:p-12">
              <div className="inline-flex items-center gap-2 bg-accent/20 rounded-full px-4 py-1.5 mb-5">
                <IndianRupee className="h-3.5 w-3.5 text-accent" />
                <span className="text-accent text-xs font-bold uppercase tracking-widest">Fee Structure</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                Affordable Quality Education
              </h3>
              <p className="font-urdu text-accent text-xl leading-loose mb-4" dir="rtl">
                معیاری تعلیم — مناسب فیس
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { label: "Monthly fees apply for all students", urdu: "تمام طالبات کے لیے ماہانہ فیس" },
                  { label: "Concessions for genuinely poor families", urdu: "غریب طالبات کے لیے رعایت دستیاب" },
                  { label: "No girl denied education for inability to pay", urdu: "کوئی مستحق طالبہ محروم نہ رہے" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white/85 text-sm">{item.label}</p>
                      <p className="font-urdu text-white/60 text-xs leading-loose" dir="rtl">{item.urdu}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/fees">
                <Button className="bg-accent hover:bg-accent/90 text-white font-bold rounded-xl px-6 shadow-lg shadow-accent/30 hover:-translate-y-0.5 transition-all w-full md:w-auto">
                  View Full Fee Structure <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <p className="font-urdu text-white/50 text-xs mt-3 leading-loose" dir="rtl">
                مکمل فیس کی تفصیل کے لیے ہم سے رابطہ کریں یا فیس پیج دیکھیں۔
              </p>
            </div>
          </div>
        </motion.div>
      </section>

    </Layout>
  );
}
