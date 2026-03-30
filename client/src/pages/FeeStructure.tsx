import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  CheckCircle2,
  Heart,
  BookOpen,
  GraduationCap,
  Star,
  Info,
  Phone,
  Mail,
  HandHeart,
} from "lucide-react";
import { motion } from "framer-motion";

const feeCategories = [
  {
    label: "Hifz-ul-Quran",
    urduLabel: "حفظ القرآن",
    description: "Full Quran memorisation programme",
    urduDescription: "مکمل حفظِ قرآن کریم",
    duration: "4–5 Years",
    monthlyFee: "Free",
    admissionFee: "Free",
    highlight: false,
    badge: "مفت تعلیم",
    badgeEn: "Free Education",
    color: "emerald",
  },
  {
    label: "Nazra & Tajweed",
    urduLabel: "ناظرہ و تجوید",
    description: "Quran recitation with correct pronunciation",
    urduDescription: "قرآن کریم تلاوت اور تجوید کے اصول",
    duration: "1–2 Years",
    monthlyFee: "Free",
    admissionFee: "Free",
    highlight: false,
    badge: "مفت تعلیم",
    badgeEn: "Free Education",
    color: "emerald",
  },
  {
    label: "Dars-e-Nizami",
    urduLabel: "درسِ نظامی",
    description: "Traditional Islamic sciences — Fiqh, Hadith, Tafsir & more",
    urduDescription: "فقہ، حدیث، تفسیر اور دیگر اسلامی علوم",
    duration: "6–8 Years",
    monthlyFee: "Free",
    admissionFee: "Free",
    highlight: true,
    badge: "مفت تعلیم",
    badgeEn: "Free Education",
    color: "emerald",
  },
  {
    label: "Islamic Ethics & Aqeedah",
    urduLabel: "اسلامی اخلاق و عقیدہ",
    description: "Belief, character, and spiritual development",
    urduDescription: "اسلامی عقائد، اخلاق اور تزکیہ نفس",
    duration: "1 Year",
    monthlyFee: "Free",
    admissionFee: "Free",
    highlight: false,
    badge: "مفت تعلیم",
    badgeEn: "Free Education",
    color: "emerald",
  },
];

const includedItems = [
  { en: "Quran & Islamic textbooks", ur: "قرآن اور اسلامی نصابی کتب" },
  { en: "Daily Islamic education (9 AM – 4 PM)", ur: "روزانہ تعلیم (صبح ۹ تا شام ۴ بجے)" },
  { en: "Expert Alima faculty guidance", ur: "ماہر عالمات کی رہنمائی" },
  { en: "Tajweed & Hifz coaching", ur: "تجوید اور حفظ کی تربیت" },
  { en: "Moral & spiritual development", ur: "اخلاقی اور روحانی تربیت" },
  { en: "Safe Islamic learning environment", ur: "محفوظ اسلامی تعلیمی ماحول" },
];

const scholarshipPoints = [
  {
    icon: Heart,
    title: "Full Scholarship for Needy Families",
    urdu: "ضرورت مند گھرانوں کے لیے مکمل وظیفہ",
    desc: "Students from financially weak backgrounds receive completely free education — no fee is ever charged.",
    urduDesc:
      "کمزور مالی حالات کے حامل خاندانوں کی طالبات کو مکمل مفت تعلیم فراہم کی جاتی ہے — کوئی فیس نہیں لی جاتی۔",
  },
  {
    icon: HandHeart,
    title: "Donation-Supported Education",
    urdu: "عطیات سے چلنے والی تعلیم",
    desc: "The Madrasa is sustained by generous donations from well-wishers and community members, enabling free access for all.",
    urduDesc:
      "مدرسہ خیرخواہ افراد اور اہل خیر کے عطیات سے چلتا ہے جس کی بدولت سب کو مفت تعلیم میسر ہے۔",
  },
  {
    icon: Star,
    title: "Merit Recognition",
    urdu: "اعزاز برائے ممتاز طالبات",
    desc: "Outstanding students are recognised and encouraged through awards and special mention at annual ceremonies.",
    urduDesc:
      "ممتاز طالبات کو سالانہ تقریب میں انعامات اور خصوصی اعزاز سے نوازا جاتا ہے۔",
  },
];

export default function FeeStructure() {
  return (
    <Layout>
      {/* Header */}
      <SectionHeader
        title="Fee Structure"
        subtitle="Committed to making Islamic education accessible to every girl, regardless of financial means."
        urduTitle="فیس کا ڈھانچہ"
        urduSubtitle="ہر طالبہ کو مالی حالات سے قطع نظر اسلامی تعلیم فراہم کرنا ہمارا عہد ہے"
      />

      {/* Banner — Free Education Commitment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground p-8 md:p-12 mb-12 shadow-xl"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, hsl(45 60% 50%) 0%, transparent 60%),
              radial-gradient(circle at 80% 20%, hsl(45 60% 50%) 0%, transparent 50%)`
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="shrink-0 bg-accent/20 border border-accent/40 rounded-full p-5">
            <BookOpen className="h-10 w-10 text-accent" />
          </div>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-1">
              Education is{" "}
              <span className="text-accent">completely free</span> for all students
            </h2>
            <p className="font-urdu text-xl text-accent mt-1 leading-relaxed" dir="rtl">
              تمام طالبات کے لیے تعلیم مکمل طور پر <span className="text-white font-bold">مفت</span> ہے
            </p>
            <p className="text-primary-foreground/80 mt-3 max-w-2xl">
              Jamia Islamia Ehya-ul-Uloom Niswa has been providing free Islamic education since 1995.
              Our mission is to ensure no girl is denied sacred knowledge due to financial constraints.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Programme Fee Table */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-primary mb-2">
          Programme-Wise Fee Details
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          پروگرام کے مطابق فیس کی تفصیل
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {feeCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card
                className={`relative border-border/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden h-full ${
                  cat.highlight ? "ring-2 ring-accent ring-offset-2" : ""
                }`}
                data-testid={`card-fee-${i}`}
              >
                {cat.highlight && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className="bg-accent text-white font-bold text-xs px-3 py-1">
                      ⭐ Most Popular
                    </Badge>
                  </div>
                )}
                <div className="h-1.5 bg-primary" />
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-primary text-xl font-serif">
                        {cat.label}
                      </CardTitle>
                      <p className="font-urdu text-accent text-base mt-1 leading-relaxed" dir="rtl">
                        {cat.urduLabel}
                      </p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary shrink-0 font-urdu text-xs mt-1">
                      {cat.badge}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">{cat.description}</p>
                  <p className="font-urdu text-muted-foreground text-sm mt-0.5" dir="rtl">
                    {cat.urduDescription}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-secondary rounded-xl p-3">
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="font-bold text-foreground text-sm">{cat.duration}</p>
                    </div>
                    <div className="bg-primary/10 rounded-xl p-3">
                      <p className="text-xs text-muted-foreground mb-1">Monthly Fee</p>
                      <p className="font-bold text-primary text-sm">{cat.monthlyFee}</p>
                    </div>
                    <div className="bg-primary/10 rounded-xl p-3">
                      <p className="text-xs text-muted-foreground mb-1">Admission Fee</p>
                      <p className="font-bold text-primary text-sm">{cat.admissionFee}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What's Included */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-primary mb-2">
          What's Included
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          تعلیم میں کیا شامل ہے
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {includedItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="flex items-start gap-3 bg-secondary/60 rounded-xl p-4 border border-border/40"
              data-testid={`item-included-${i}`}
            >
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">{item.en}</p>
                <p className="font-urdu text-accent text-sm mt-0.5" dir="rtl">{item.ur}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Scholarships & Support */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-primary mb-2">
          Scholarships & Financial Support
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          وظائف اور مالی تعاون
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {scholarshipPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
            >
              <Card className="border-border/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl h-full" data-testid={`card-scholarship-${i}`}>
                <CardContent className="pt-6">
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <point.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-primary mb-1">{point.title}</h3>
                  <p className="font-urdu text-accent text-sm mb-3 leading-relaxed" dir="rtl">{point.urdu}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{point.desc}</p>
                  <p className="font-urdu text-muted-foreground text-sm mt-2 leading-relaxed" dir="rtl">{point.urduDesc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Important Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-accent/10 border border-accent/30 rounded-2xl p-6 md:p-8 mb-12 flex gap-4"
        data-testid="notice-fee-policy"
      >
        <Info className="h-6 w-6 text-accent shrink-0 mt-0.5" />
        <div>
          <h3 className="font-serif text-lg font-bold text-primary mb-2">
            Important Note on Fee Policy
          </h3>
          <p className="text-foreground/80 leading-relaxed mb-2">
            While education at Jamia Islamia is fully free, students and families who wish to contribute
            voluntarily to support the institution and help fund education for underprivileged students are
            warmly welcomed. Every contribution — however small — sustains this noble mission.
          </p>
          <p className="font-urdu text-accent text-base leading-relaxed" dir="rtl">
            جامعہ میں تعلیم مکمل مفت ہے، تاہم جو احباب اپنی خوشی سے ادارے کی مالی مدد کرنا چاہیں،
            وہ ضرور کریں — ہر چھوٹا تعاون اس مقدس مشن کو آگے بڑھاتا ہے۔
          </p>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground p-8 md:p-12 text-center shadow-xl"
        data-testid="section-fee-cta"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, hsl(45 60% 50%) 0%, transparent 70%)`
          }}
        />
        <div className="relative z-10">
          <GraduationCap className="h-12 w-12 text-accent mx-auto mb-4" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
            Ready to Enrol Your Daughter?
          </h2>
          <p className="font-urdu text-xl text-accent mb-6" dir="rtl">
            کیا آپ اپنی بیٹی کا داخلہ کرانا چاہتے ہیں؟
          </p>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Admissions are open throughout the year. Contact us to learn more about
            enrolment, schedules, and how we can support your child's Islamic education journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg"
                data-testid="button-enrol-contact"
              >
                <Mail className="h-4 w-4 mr-2" />
                Contact Us
              </Button>
            </Link>
            <a href="tel:9849132838">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-bold"
                data-testid="button-enrol-call"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call: 9849132838
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}
