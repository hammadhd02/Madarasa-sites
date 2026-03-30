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
  Info,
  Phone,
  Mail,
  HandHeart,
  IndianRupee,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";

const feeCategories = [
  {
    label: "Hifz-ul-Quran",
    urduLabel: "حفظ القرآن",
    description: "Full Quran memorisation programme",
    urduDescription: "مکمل حفظِ قرآن کریم",
    duration: "4–5 Years",
    schedule: "9 AM – 4 PM",
    highlight: false,
  },
  {
    label: "Nazra & Tajweed",
    urduLabel: "ناظرہ و تجوید",
    description: "Quran recitation with correct pronunciation",
    urduDescription: "قرآن کریم تلاوت اور تجوید کے اصول",
    duration: "1–2 Years",
    schedule: "9 AM – 4 PM",
    highlight: false,
  },
  {
    label: "Dars-e-Nizami",
    urduLabel: "درسِ نظامی",
    description: "Traditional Islamic sciences — Fiqh, Hadith, Tafsir & more",
    urduDescription: "فقہ، حدیث، تفسیر اور دیگر اسلامی علوم",
    duration: "6–8 Years",
    schedule: "9 AM – 4 PM",
    highlight: true,
  },
  {
    label: "Islamic Ethics & Aqeedah",
    urduLabel: "اسلامی اخلاق و عقیدہ",
    description: "Belief, character, and spiritual development",
    urduDescription: "اسلامی عقائد، اخلاق اور تزکیہ نفس",
    duration: "1 Year",
    schedule: "9 AM – 4 PM",
    highlight: false,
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
    title: "Scholarship for Genuinely Poor Students",
    urdu: "غریب طالبات کے لیے وظیفہ",
    desc: "Students from genuinely poor and financially weak backgrounds may be eligible for fee concession or full scholarship, subject to assessment. Please contact us directly to apply.",
    urduDesc:
      "واقعی غریب اور مالی طور پر کمزور گھرانوں کی طالبات فیس میں رعایت یا مکمل وظیفے کی اہل ہو سکتی ہیں۔ درخواست کے لیے ہم سے براہ راست رابطہ کریں۔",
  },
  {
    icon: HandHeart,
    title: "Assessed Case by Case",
    urdu: "ہر کیس کا انفرادی جائزہ",
    desc: "Fee concessions are reviewed on an individual basis. Our administration will evaluate each application with care and compassion.",
    urduDesc:
      "فیس میں رعایت انفرادی بنیاد پر جانچی جاتی ہے۔ ہماری انتظامیہ ہر درخواست کا ہمدردی سے جائزہ لیتی ہے۔",
  },
  {
    icon: Heart,
    title: "Community & Donor Support",
    urdu: "اہلِ خیر کا تعاون",
    desc: "Generous donors from the community help support scholarships for deserving students, ensuring that financial hardship does not become a barrier to Islamic education.",
    urduDesc:
      "اہلِ خیر احباب مستحق طالبات کے وظائف میں مدد کرتے ہیں تاکہ مالی تنگی علم حاصل کرنے میں رکاوٹ نہ بنے۔",
  },
];

export default function FeeStructure() {
  return (
    <Layout>
      <SectionHeader
        title="Fee Structure"
        subtitle="Our programmes are offered at an accessible fee. For the exact current fee schedule, please contact us directly."
        urduTitle="فیس کا ڈھانچہ"
        urduSubtitle="فیس کی تفصیل جاننے کے لیے براہ کرم ہم سے براہ راست رابطہ کریں"
      />

      {/* Contact CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground p-8 md:p-12 mb-12 shadow-xl"
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, hsl(45 60% 50%) 0%, transparent 60%),
              radial-gradient(circle at 80% 20%, hsl(45 60% 50%) 0%, transparent 50%)`,
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="shrink-0 bg-accent/20 border border-accent/40 rounded-full p-5">
            <IndianRupee className="h-10 w-10 text-accent" />
          </div>
          <div className="flex-1">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-1">
              Enquire About the{" "}
              <span className="text-accent">Current Fee Structure</span>
            </h2>
            <p className="font-urdu text-xl text-accent mt-1 leading-relaxed" dir="rtl">
              موجودہ فیس کے بارے میں معلومات کے لیے ہم سے رابطہ کریں
            </p>
            <p className="text-primary-foreground/80 mt-3 max-w-2xl">
              Fee details vary by programme and year of study. Contact us to get the
              complete, up-to-date fee schedule and admission information.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <a href="tel:9849132838">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg w-full"
                data-testid="button-fee-call"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call: 9849132838
              </Button>
            </a>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-bold w-full"
                data-testid="button-fee-contact"
              >
                <Mail className="h-4 w-4 mr-2" />
                Send a Message
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Programme Overview */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-primary mb-2">
          Our Programmes
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          ہمارے پروگرام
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
                data-testid={`card-programme-${i}`}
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
                  <div>
                    <CardTitle className="text-primary text-xl font-serif">
                      {cat.label}
                    </CardTitle>
                    <p className="font-urdu text-accent text-base mt-1 leading-relaxed" dir="rtl">
                      {cat.urduLabel}
                    </p>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">{cat.description}</p>
                  <p className="font-urdu text-muted-foreground text-sm mt-0.5" dir="rtl">
                    {cat.urduDescription}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-secondary rounded-xl p-3">
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="font-bold text-foreground text-sm">{cat.duration}</p>
                    </div>
                    <div className="bg-secondary rounded-xl p-3 flex flex-col items-center justify-center">
                      <Clock className="h-3.5 w-3.5 text-primary mb-1" />
                      <p className="font-bold text-foreground text-sm">{cat.schedule}</p>
                      <p className="text-xs text-muted-foreground">Mon – Thu, Sat</p>
                    </div>
                  </div>
                  <div className="mt-4 bg-accent/10 border border-accent/20 rounded-xl p-3 text-center">
                    <p className="text-sm text-muted-foreground">
                      Fee details — <span className="font-semibold text-primary">contact us for current rates</span>
                    </p>
                    <p className="font-urdu text-accent text-sm mt-1" dir="rtl">
                      فیس کی تفصیل کے لیے ہم سے رابطہ کریں
                    </p>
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
          What's Included in Your Fee
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          فیس میں کیا شامل ہے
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

      {/* Scholarships for Poor Students */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-primary mb-2">
          Financial Support for Poor Students
        </h2>
        <p className="font-urdu text-lg text-accent mb-8" dir="rtl">
          غریب طالبات کے لیے مالی تعاون
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {scholarshipPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
            >
              <Card
                className="border-border/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl h-full"
                data-testid={`card-scholarship-${i}`}
              >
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
            Important Note
          </h3>
          <p className="text-foreground/80 leading-relaxed mb-2">
            Fees are charged for all enrolled students. However, if your family is
            genuinely in financial difficulty, please speak to us — we assess each
            case individually and provide support or concession where needed. Our goal
            is to ensure no deserving girl is denied an Islamic education.
          </p>
          <p className="font-urdu text-accent text-base leading-relaxed" dir="rtl">
            تمام طالبات سے فیس لی جاتی ہے۔ تاہم اگر آپ کا گھرانہ واقعی مالی مشکلات میں ہے تو براہ کرم ہم سے بات کریں — ہم ہر کیس کا انفرادی جائزہ لیتے ہیں اور ضرورت کے مطابق رعایت یا مدد فراہم کرتے ہیں۔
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
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, hsl(45 60% 50%) 0%, transparent 70%)`,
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
            Admissions are open throughout the year. Contact us to get the current fee
            schedule, learn about enrolment, and discuss any financial support requirements.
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
