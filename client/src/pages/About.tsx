import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Star, BookOpen, GraduationCap, Users, Phone, Mail, MapPin, Award, Heart, Lightbulb } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const stats = [
  { value: "150+", label: "Students Enrolled", labelUrdu: "طالبات زیر تعلیم", icon: Users },
  { value: "1995", label: "Year Founded", labelUrdu: "سال تاسیس", icon: Star },
  { value: "15+", label: "Hafiz-ul-Quran", labelUrdu: "حافظات قرآن", icon: BookOpen },
  { value: "9+", label: "Alima Graduates", labelUrdu: "فارغات عالمہ", icon: GraduationCap },
];

const departments = [
  {
    title: "Hifz with Tajweed",
    titleUrdu: "حفظ قرآن مع تجوید",
    desc: "Full memorisation of the Holy Quran with correct pronunciation and rules of Tajweed, under the guidance of qualified Huffaz.",
  },
  {
    title: "Nazra & Qaida",
    titleUrdu: "ناظرہ قرآن و قاعدہ",
    desc: "Foundational Quran reading (Nazra) and elementary Arabic script (Qaida) for beginners of all ages.",
  },
  {
    title: "5-Year Alima Course",
    titleUrdu: "پانچ سالہ درس نظامی (عالمہ کورس)",
    desc: "A rigorous five-year programme covering Fiqh, Hadith, Tafseer, Arabic grammar and more. Admission by examination only.",
  },
];

export default function About() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-10">

        {/* ══ INTRO HERO ══ */}
        <motion.div {...fadeUp(0)} className="relative rounded-3xl overflow-hidden shadow-2xl bg-primary">
          {/* Decorative orbs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full -mr-24 -mt-24 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full -ml-16 -mb-16 blur-2xl pointer-events-none" />
          {/* Bismillah watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="font-urdu text-white/[0.04] text-[10rem] leading-none">﷽</span>
          </div>

          <div className="relative z-10 px-8 md:px-14 py-12 text-center">
            {/* Divider top */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12 bg-accent/50" />
              <Star className="h-4 w-4 text-accent fill-accent" />
              <div className="h-px w-12 bg-accent/50" />
            </div>

            {/* Urdu heading */}
            <h1 className="font-urdu text-4xl md:text-5xl font-bold text-white leading-[1.7] mb-2" dir="rtl">
              ادارے کا مکمل تعارف
            </h1>
            <p className="font-serif text-xl md:text-2xl font-bold text-accent mb-1 tracking-wide">
              Introduction to the Institution
            </p>
            <p className="text-white/60 text-sm mb-8">
              Jamia Islamia Ehya-ul-Uloom Niswa &nbsp;·&nbsp; Est. 1995 &nbsp;·&nbsp; Regd. No. 5598/96
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/10 border border-white/15 rounded-2xl px-4 py-4 backdrop-blur-sm">
                  <s.icon className="h-5 w-5 text-accent mx-auto mb-1" />
                  <p className="font-serif text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-white/70 text-xs leading-tight">{s.label}</p>
                  <p className="font-urdu text-white/50 text-xs leading-snug mt-0.5" dir="rtl">{s.labelUrdu}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ══ INTRODUCTION PARAGRAPHS ══ */}
        <motion.div {...fadeUp(0.08)} className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary">About the Institution</h2>
              <p className="font-urdu text-sm text-primary/70" dir="rtl">ادارے کے بارے میں</p>
            </div>
          </div>

          {/* Hadith */}
          <div className="bg-primary/5 border-l-4 border-accent rounded-r-2xl px-6 py-4 mb-8">
            <p className="font-urdu text-xl text-primary font-bold leading-loose" dir="rtl">
              «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»
            </p>
            <p className="text-muted-foreground text-sm italic mt-1">
              "The best of you are those who learn the Quran and teach it." — Sahih Bukhari
            </p>
          </div>

          <div className="space-y-5 text-foreground/80 leading-relaxed">
            <p className="font-urdu text-base leading-loose text-right" dir="rtl">
              جامعہ اسلامیہ احیاء العلوم (نسواں) ۱۹۹۵ء میں حضرت مفتی امام الدین جمیعی صاحب کی فکر اور سرپرستی میں قائم کیا گیا۔ یہ ادارہ لڑکیوں کی دینی تعلیم و تربیت کے لیے وقف ہے اور آج حیدرآباد کے چند ممتاز دینی مراکز میں شمار ہوتا ہے۔
            </p>
            <p>
              <strong>Jamia Islamia Ehya-ul-Uloom Niswa</strong> was established in <strong>1995</strong> under the guidance of <strong>Mufti Imamuddin Jaami'i</strong> in Hasan Nagar, Hyderabad, Telangana. From its very first day, the institution has been dedicated exclusively to the Islamic education and moral upbringing of girls.
            </p>
            <p className="font-urdu text-base leading-loose text-right" dir="rtl">
              اس ادارے میں طالبات کو حفظ قرآن، ناظرہ، قاعدہ، اور پانچ سالہ درسِ نظامی (عالمہ کورس) کی تعلیم دی جاتی ہے۔ تمام اساتذہ تجربہ کار اور باعمل خواتین پر مشتمل ہیں جو طالبات کی علمی اور روحانی تربیت میں مصروف ہیں۔
            </p>
            <p>
              The Madrasa currently enrols over <strong>150 students</strong> across three departments. Classes run from <strong>9:00 AM to 4:00 PM</strong>, Monday through Thursday and Saturday–Sunday, with <strong>Friday as the weekly holiday</strong>. A team of dedicated, qualified female teachers — along with select part-time male scholars — ensures that every student receives both knowledge and character-building (Tarbiyah).
            </p>
            <p className="font-urdu text-base leading-loose text-right" dir="rtl">
              الحمد للہ! اب تک ۱۵ سے زائد طالبات حافظات قرآن بن چکی ہیں اور ۹ سے زائد طالبات درسِ نظامی مکمل کر کے عالمہ کی سند حاصل کر چکی ہیں۔ ادارے کی یہ کامیابیاں بانی کے خلوص اور اساتذہ کی محنت کا ثمرہ ہیں۔
            </p>
            <p>
              To date, the institution has produced <strong>15+ Hafizat-ul-Quran</strong> and <strong>9+ Alima graduates</strong> — a testament to its rigorous curriculum and the sincerity of its founder and teachers. Fees are charged to all students; however, concessions are available on a case-by-case basis for genuinely needy families.
            </p>
          </div>
        </motion.div>

        {/* ══ DEPARTMENTS ══ */}
        <motion.div {...fadeUp(0.12)}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-border" />
            <h2 className="font-serif text-xl font-bold text-primary px-2">Departments</h2>
            <p className="font-urdu text-sm text-primary/70 px-1" dir="rtl">شعبہ جات</p>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {departments.map((d, i) => (
              <motion.div
                key={d.title}
                {...fadeUp(0.12 + i * 0.06)}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-serif text-base font-bold text-primary mb-1">{d.title}</h3>
                <p className="font-urdu text-sm text-accent mb-3" dir="rtl">{d.titleUrdu}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ══ FOUNDER ══ */}
        <motion.div {...fadeUp(0.16)} className="bg-primary rounded-3xl overflow-hidden shadow-xl">
          <div className="grid md:grid-cols-5">
            {/* Left accent */}
            <div className="md:col-span-2 bg-accent/20 flex flex-col items-center justify-center p-10">
              <div className="w-20 h-20 bg-accent/30 border-2 border-accent/50 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-9 w-9 text-accent" />
              </div>
              <p className="font-urdu text-accent text-2xl font-bold text-center leading-loose" dir="rtl">
                مفتی امام الدین جمیعی
              </p>
              <p className="font-serif text-white/80 text-sm text-center mt-1">Mufti Imamuddin Jaami'i</p>
              <p className="text-white/50 text-xs text-center mt-1">Founder & Patron</p>
            </div>
            {/* Right text */}
            <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <Star className="h-4 w-4 text-accent fill-accent" />
                <h3 className="font-serif text-xl font-bold text-white">Founder's Legacy</h3>
              </div>
              <div className="space-y-4 text-white/80 text-sm leading-relaxed">
                <p className="font-urdu text-base leading-loose" dir="rtl">
                  مفتی امام الدین جمیعی صاحب نے نہایت سادہ اور محدود وسائل سے اس ادارے کی بنیاد ڈالی۔ انہوں نے اپنی جوانی میں علم کی تلاش میں متعدد ریاستوں کا سفر کیا اور ملک کے نامور علماء سے استفادہ کیا۔ ان کی زندگی تواضع، محنت اور دینی خدمت کا بہترین نمونہ ہے۔
                </p>
                <p>
                  Mufti Imamuddin Jaami'i founded this institution out of a deeply felt need to provide quality Islamic education to girls. Having himself studied under renowned scholars across multiple states — overcoming financial hardship and great personal sacrifice — he channelled that same spirit of dedication into building an institution that would outlast him.
                </p>
                <p>
                  His vision was simple: that no girl in the community should remain deprived of Quranic and Islamic knowledge. Today, the Madrasa stands as living proof of that vision.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ══ VALUES ══ */}
        <motion.div {...fadeUp(0.2)} className="grid md:grid-cols-3 gap-5">
          {[
            { icon: BookOpen, title: "Sacred Knowledge", titleUrdu: "علمِ دین", desc: "Rooted in the Quran and Sunnah, our curriculum preserves the authentic tradition of Islamic scholarship." },
            { icon: Lightbulb, title: "Character & Tarbiyah", titleUrdu: "اخلاق و تربیت", desc: "Beyond textbooks, we nurture honesty, modesty, and God-consciousness in every student." },
            { icon: Award, title: "Academic Excellence", titleUrdu: "علمی فضیلت", desc: "Rigorous standards and qualified teachers ensure every graduate is confident and capable." },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              {...fadeUp(0.2 + i * 0.06)}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm text-center hover:shadow-md hover:border-primary/20 transition-all"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <v.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-base font-bold text-primary mb-0.5">{v.title}</h3>
              <p className="font-urdu text-sm text-accent mb-3" dir="rtl">{v.titleUrdu}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ══ CONTACT ══ */}
        <motion.div {...fadeUp(0.24)} className="bg-accent/10 border border-accent/25 rounded-3xl p-8 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-primary mb-5 flex items-center gap-2">
            <Mail className="h-5 w-5 text-accent" /> Contact Information
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-foreground mb-0.5">Address</p>
                <p className="text-muted-foreground text-sm">Hasan Nagar, Ranga Reddy Dist.<br />Hyderabad, Telangana — 500052</p>
                <p className="font-urdu text-xs text-primary/60 mt-1" dir="rtl">حسن نگر، ضلع رنگا ریڈی، حیدرآباد</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-foreground mb-0.5">Phone</p>
                <a href="tel:9849132838" className="block text-sm text-primary hover:text-accent transition-colors font-medium">9849132838</a>
                <a href="tel:9701013912" className="block text-sm text-primary hover:text-accent transition-colors font-medium">9701013912</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-foreground mb-0.5">Email</p>
                <a href="mailto:hammadhd02@gmail.com" className="text-sm text-primary hover:text-accent transition-colors font-medium break-all">
                  hammadhd02@gmail.com
                </a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </Layout>
  );
}
