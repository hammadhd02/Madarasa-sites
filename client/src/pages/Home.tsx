import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnnouncements, useDailyInspirations } from "@/hooks/use-madrasa";
import { Link } from "wouter";
import { ArrowRight, Calendar, Clock, Users, GraduationCap, ClipboardCheck, Book, Bell, Sparkles, BookOpen, ShieldCheck, Target, IndianRupee, Phone, Mail } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import banner1 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.05_PM_1768891259021.jpeg";
import banner2 from "@assets/WhatsApp_Image_2026-01-19_at_1.24.06_PM_1768891259022.jpeg";
import banner3 from "@assets/IMG_20260119_132242_1768813893243.jpg";
import libraryImg from "@assets/IMG_20260119_132256_1769270844047.jpg";
import activityImg from "@assets/IMG_20260119_132317_1769270844090.jpg";

export default function Home() {
  const { data: announcements, isLoading } = useAnnouncements();
  const { data: inspirations } = useDailyInspirations();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-12 md:py-24 overflow-hidden rounded-3xl bg-primary text-primary-foreground mb-16 shadow-2xl">
        {/* Background Images Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 z-10" />
          <div className="grid grid-cols-3 h-full opacity-40">
            <img src={banner1} alt="Madrasa Banner 1" className="w-full h-full object-cover" />
            <img src={banner2} alt="Madrasa Banner 2" className="w-full h-full object-cover" />
            <img src={banner3} alt="Madrasa Banner 3" className="w-full h-full object-cover" />
          </div>
        </div>
        
        <div className="container relative z-20 px-6 mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full text-accent-foreground mb-6 border border-accent/30">
              <span className="text-sm font-bold uppercase tracking-wider">Established: 1995 | Contact Us: 9849132838</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Ehya Ul Uloom Niswa
              <span className="block mt-4 text-3xl md:text-5xl font-urdu text-accent" dir="rtl">
                جامعہ اسلامیہ احیاء العلوم نسواں
              </span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              Welcome to Ehya Ul Uloom Niswa. Preserving the light of Iman, nurturing sacred knowledge, and shaping the future of the Ummah through Taqwa and Education.
            </p>
            <p className="text-xl md:text-2xl text-accent max-w-2xl mx-auto mb-8 leading-relaxed font-urdu" dir="rtl">
              احیاء العلوم نسواں میں آپ کا خیر مقدم ہے۔ ایمان کی روشنی کی حفاظت، علم دین کی آبیاری، اور تقویٰ و تعلیم کے ذریعے امتِ مسلمہ کے مستقبل کی تعمیر۔
            </p>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 mb-8 max-w-2xl mx-auto">
              <p className="text-lg md:text-xl text-primary-foreground leading-relaxed">
                Whether you want to enroll your child or just say Salaam, we are here to answer any questions you may have.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Explore Courses
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 rounded-xl">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Access Shortcuts */}
      <section className="mb-16">
        <SectionHeader 
          title="Quick Access" 
          subtitle="Direct links to essential Madrasa services and daily practices."
          centered
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Prayer Times", urdu: "نماز کے اوقات", icon: Clock, href: "/prayer-times", color: "bg-teal-500" },
            { label: "Dua & Ahadith", urdu: "دعا اور احادیث", icon: Book, href: "/knowledge", color: "bg-purple-500" },
            { label: "Classes", urdu: "کلاسز", icon: GraduationCap, href: "/courses", color: "bg-green-500" },
            { label: "Attendance", urdu: "حاضری", icon: ClipboardCheck, href: "/contact", color: "bg-orange-500" },
            { label: "Announcements", urdu: "اعلانات", icon: Bell, href: "/", color: "bg-red-500" },
            { label: "Teachers", urdu: "اساتذہ", icon: Users, href: "/teachers", color: "bg-blue-500" },
          ].map((shortcut, idx) => (
            <Link key={idx} href={shortcut.href}>
              <div className="group flex flex-col items-center p-6 bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer text-center">
                <div className={cn("p-3 rounded-xl mb-3 text-white transition-transform group-hover:scale-110", shortcut.color)}>
                  <shortcut.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-primary">{shortcut.label}</span>
                <span className="text-xs font-urdu text-primary/70 mt-1" dir="rtl">{shortcut.urdu}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold text-primary mb-2">Why Choose Ehya Ul Uloom Niswa?</h2>
          <div className="font-urdu text-2xl text-primary" dir="rtl">
            ہم احیاء العلوم نسواں کا انتخاب کیوں کریں؟
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "Expert Female Faculty", 
              urdu: "ماہر معلمات",
              desc: "Our institution is primarily led by qualified female scholars (Alimas), providing a comfortable and dedicated learning environment for girls.",
              urduDesc: "ہمارا ادارہ بنیادی طور پر مستند عالمات کے زیرِ نگرانی ہے، جو طالبات کے لیے ایک پرسکون اور مخصوص تعلیمی ماحول فراہم کرتا ہے۔",
              icon: <Users className="h-8 w-8 text-primary" />
            },
            { 
              title: "Holistic Character Building", 
              urdu: "جامع تربیت",
              desc: "We focus not just on academic excellence, but also on nurturing Tarbiyah (moral upbringing) and Akhlaq (character) in every student.",
              urduDesc: "ہم صرف تعلیمی برتری پر ہی نہیں، بلکہ ہر طالبہ کی اخلاقی تربیت اور کردار سازی پر بھی توجہ دیتے ہیں۔",
              icon: <Sparkles className="h-8 w-8 text-primary" />
            },
            { 
              title: "Support for Deserving Students", 
              urdu: "مستحق طالبات کی مدد",
              desc: "We believe no deserving student should be denied Islamic education. Fee concessions are available for genuinely poor students — contact us to learn more.",
              urduDesc: "ہم یقین رکھتے ہیں کہ کوئی بھی مستحق طالبہ تعلیم سے محروم نہ ہو۔ غریب طالبات کے لیے فیس میں رعایت دستیاب ہے — مزید معلومات کے لیے ہم سے رابطہ کریں۔",
              icon: <GraduationCap className="h-8 w-8 text-primary" />
            }
          ].map((reason, idx) => (
            <div key={idx} className="bg-card p-8 rounded-3xl border border-border/50 shadow-sm hover:shadow-md transition-all text-center">
              <div className="inline-flex p-4 bg-primary/5 rounded-2xl mb-6">
                {reason.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-primary mb-2">{reason.title}</h3>
              <div className="font-urdu text-xl text-primary mb-4" dir="rtl">{reason.urdu}</div>
              <p className="text-muted-foreground leading-relaxed mb-4">{reason.desc}</p>
              <p className="font-urdu text-muted-foreground text-lg leading-loose" dir="rtl">{reason.urduDesc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Empowering the next generation of Muslim women with authentic Islamic knowledge and character.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="flex gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10 hover-elevate transition-all">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-primary">Sacred Knowledge</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive curriculum in Quran, Hadith, and Fiqh.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-accent/5 border border-accent/10 hover-elevate transition-all">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-primary">Character Building</h3>
                  <p className="text-sm text-muted-foreground">Nurturing Taqwa, modesty, and Islamic values (Akhlaq).</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10 hover-elevate transition-all">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-primary">Ummah Service</h3>
                  <p className="text-sm text-muted-foreground">Preparing dedicated teachers and leaders for the community.</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 font-urdu" dir="rtl">
              <p className="text-xl leading-loose text-accent">
                ہمارا مشن اعلیٰ معیار کی اسلامی تعلیم فراہم کرنا ہے جو طالبات کو مقصد اور خدمت کی زندگی گزارنے کے لیے بااختیار بنائے۔ ہم مستحق طالبات کو فیس میں رعایت فراہم کرنے کے لیے وقف ہیں تاکہ کوئی بھی غریب طالبہ علم سے محروم نہ رہے۔
              </p>
            </div>
          </motion.div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-auto md:h-[600px] group">
            <img src={banner2} alt="Students studying" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="text-white font-serif text-2xl mb-2 italic">"Knowledge is a light that Allah throws into the heart."</div>
              <div className="text-accent font-medium">— Imam Malik (RA)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Founder Tribute Section */}
      <section className="mb-16 relative py-16 px-8 md:px-12 rounded-[2rem] overflow-hidden">
        {/* Visual background element */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90 z-0" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -ml-32 -mb-32 blur-3xl" />
        
        <div className="relative z-10 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 space-y-6">
            <div className="inline-block p-3 bg-accent/20 rounded-2xl backdrop-blur-sm border border-accent/30">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
              A Legacy of Simplicity & Dedication
            </h2>
            <p className="text-xl text-primary-foreground/90 font-serif italic">
              "My only goal is to serve the Ummah and preserve the light of knowledge for future generations."
            </p>
            <div className="pt-4">
              <div className="text-white font-bold text-xl">Mufti Imamuddin Jaami'i</div>
              <div className="text-accent font-medium">Founder & Visionary</div>
            </div>
          </div>
          
          <div className="md:col-span-7 space-y-8 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
            <div className="space-y-4">
              <p className="text-lg text-primary-foreground/90 leading-relaxed">
                Founded by <span className="font-bold text-accent">Mufti Imamuddin Jaami'i</span> in 1995, Ehya Ul Uloom Niswa is the fruit of a lifetime of hard work. 
                Despite his humble village origins and weak financial start, he traveled across multiple states, sacrificing personal comfort to master Islamic sciences. 
                His life is defined by profound simplicity and an unwavering commitment to the future of the Muslim Ummah.
              </p>
              <div className="h-px bg-white/10 w-full my-6" />
              <div className="font-urdu space-y-4" dir="rtl">
                <p className="text-2xl leading-loose text-accent font-bold">
                  خدمتِ امت اور سادگی کا نمونہ
                </p>
                <p className="text-xl leading-relaxed text-primary-foreground/90">
                  مفتی امام الدین جمیعی کی زندگی سادگی، تقویٰ اور انتھک محنت کی ایک روشن مثال ہے۔ 1995 میں اس ادارے کی بنیاد رکھ کر انہوں نے امتِ مسلمہ کے مستقبل کو سنوارنے کا بیڑا اٹھایا۔ ایک معمولی گاؤں سے تعلق رکھنے والے مفتی صاحب نے محدود وسائل کے باوجود کئی ریاستوں کا تعلیمی سفر کیا اور اپنی پوری زندگی علم دین کی ترویج اور امت کی خدمت کے لیے وقف کر دی۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure CTA Section */}
      <section className="mb-16">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-2xl">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 10% 60%, hsl(45 60% 50%) 0%, transparent 50%),
                radial-gradient(circle at 90% 30%, hsl(45 60% 50%) 0%, transparent 40%)`,
            }}
          />
          <div className="relative z-10 grid md:grid-cols-2 gap-0">
            {/* Left: Info */}
            <div className="p-8 md:p-12">
              <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-2 mb-6">
                <IndianRupee className="h-4 w-4 text-accent" />
                <span className="text-sm font-bold text-accent uppercase tracking-wider">Admissions Open</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                Fee Structure & Admissions
              </h2>
              <p className="font-urdu text-xl text-accent mb-4 leading-relaxed" dir="rtl">
                فیس اور داخلے کی معلومات
              </p>
              <p className="text-primary-foreground/85 leading-relaxed mb-4">
                Our programmes are offered at an accessible fee. Contact us directly to get the current
                fee schedule for each programme. Fee concessions are available for students from
                genuinely poor families.
              </p>
              <p className="font-urdu text-primary-foreground/80 text-base leading-relaxed" dir="rtl">
                ہمارے پروگرام قابلِ رسائی فیس پر پیش کیے جاتے ہیں۔ موجودہ فیس کی تفصیل جاننے کے لیے ہم سے رابطہ کریں۔ واقعی غریب گھرانوں کی طالبات کے لیے فیس میں رعایت دستیاب ہے۔
              </p>
            </div>

            {/* Right: Action Buttons + Key Points */}
            <div className="bg-white/5 backdrop-blur-sm border-l border-white/10 p-8 md:p-12 flex flex-col justify-center gap-6">
              <div className="space-y-3">
                {[
                  { icon: BookOpen, text: "Hifz, Nazra, Dars-e-Nizami & more", ur: "حفظ، ناظرہ، درسِ نظامی اور مزید" },
                  { icon: Clock, text: "Classes: Monday–Saturday, 9 AM – 4 PM", ur: "پیر تا ہفتہ، صبح ۹ تا شام ۴ بجے" },
                  { icon: ShieldCheck, text: "Fee concession for genuinely poor students", ur: "غریب طالبات کے لیے فیس میں رعایت" },
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="bg-accent/20 rounded-lg p-1.5 shrink-0 mt-0.5">
                      <pt.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{pt.text}</p>
                      <p className="font-urdu text-accent text-xs mt-0.5" dir="rtl">{pt.ur}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <Link href="/fees">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg w-full"
                    data-testid="button-home-fee-details"
                  >
                    <IndianRupee className="h-4 w-4 mr-2" />
                    View Fee Details
                  </Button>
                </Link>
                <a href="tel:9849132838" className="w-full">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 font-bold w-full"
                    data-testid="button-home-fee-call"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call: 9849132838
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Life Section */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <SectionHeader 
            title="Campus Life" 
            subtitle="Glimpses into our vibrant learning environment and facilities."
          />
          <div className="font-urdu text-right" dir="rtl">
            <h2 className="text-3xl font-bold text-accent mb-2">کیمپس کی زندگی</h2>
            <p className="text-muted-foreground">روزمرہ کی سرگرمیوں اور ہماری سہولیات کی جھلکیاں</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="group relative rounded-3xl overflow-hidden shadow-xl aspect-video border border-border">
            <img src={libraryImg} alt="Madrasa Library" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-serif text-xl font-bold">Comprehensive Library</p>
              <p className="text-accent font-urdu text-lg" dir="rtl">ادارے کی لائبریری</p>
            </div>
          </div>
          <div className="group relative rounded-3xl overflow-hidden shadow-xl aspect-video border border-border">
            <img src={activityImg} alt="Student Activities" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-serif text-xl font-bold">Islamic Environment</p>
              <p className="text-accent font-urdu text-lg" dir="rtl">اسلامی ماحول</p>
            </div>
          </div>
        </div>

        <SectionHeader 
          title="Latest Announcements" 
          subtitle="Stay updated with the latest news and updates from our administration."
          centered
        />

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="h-48 bg-muted rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {announcements?.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-secondary/30 rounded-2xl border border-dashed border-secondary-foreground/20">
                <p className="text-muted-foreground">No announcements at the moment.</p>
              </div>
            ) : (
              announcements?.map((announcement) => (
                <Card key={announcement.id} className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-accent font-medium mb-2">
                      <Calendar className="h-4 w-4" />
                      {announcement.date ? format(new Date(announcement.date), 'MMMM d, yyyy') : 'Recent'}
                    </div>
                    <CardTitle className="font-serif text-xl text-primary">{announcement.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                      {announcement.content}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </section>

      {/* Features/Values Section */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        {[
          { title: "Qualified Teachers", desc: "Learn from experienced educators with deep knowledge of Islamic sciences.", icon: "👨‍🏫" },
          { title: "Holistic Curriculum", desc: "A balanced approach combining traditional wisdom with modern relevance.", icon: "📚" },
          { title: "Community Focus", desc: "Building strong bonds through brotherhood, sisterhood, and service.", icon: "🤝" }
        ].map((feature, idx) => (
          <div key={idx} className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="font-serif text-xl font-bold text-primary mb-3">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.desc}</p>
          </div>
        ))}
      </section>
    </Layout>
  );
}
