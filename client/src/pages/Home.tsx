import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnnouncements, useDailyInspirations } from "@/hooks/use-madrasa";
import { Link } from "wouter";
import { ArrowRight, Calendar, Clock, Users, GraduationCap, ClipboardCheck, Book, Bell } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import banner1 from "@assets/IMG_20260119_132317_1768813893139.jpg";
import banner2 from "@assets/IMG_20260119_132256_1768813893177.jpg";
import banner3 from "@assets/IMG_20260119_132242_1768813893243.jpg";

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
              <span className="text-sm font-bold uppercase tracking-wider">Contact Us: 9849132838</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Jamia Islamia Ehya-ul-Uloom niswa
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              Welcome to Jamia Islamia Ehya-ul-Uloom niswa. A sanctuary for learning, spiritual growth, and community building. Join us on a journey of discovery.
            </p>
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
            { label: "Teachers", icon: Users, href: "/teachers", color: "bg-blue-500" },
            { label: "Classes", icon: GraduationCap, href: "/courses", color: "bg-green-500" },
            { label: "Attendance", icon: ClipboardCheck, href: "/contact", color: "bg-orange-500" },
            { label: "Dua & Ahadith", icon: Book, href: "/knowledge", color: "bg-purple-500" },
            { label: "Announcements", icon: Bell, href: "/", color: "bg-red-500" },
            { label: "Prayer Times", icon: Clock, href: "/", color: "bg-teal-500" },
          ].map((shortcut, idx) => (
            <Link key={idx} href={shortcut.href}>
              <div className="group flex flex-col items-center p-6 bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer">
                <div className={cn("p-3 rounded-xl mb-3 text-white transition-transform group-hover:scale-110", shortcut.color)}>
                  <shortcut.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-primary">{shortcut.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily Inspiration Section */}
      <section className="mb-16">
        <SectionHeader 
          title="Daily Inspiration" 
          subtitle="Ahadith and Supplications to illuminate your day with knowledge and faith."
          centered
        />
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover-elevate bg-card border-border/50 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-primary/5 pb-4">
              <div className="flex items-center gap-3">
                <Book className="h-6 w-6 text-primary" />
                <CardTitle className="font-serif text-xl text-primary">Hadith on Knowledge</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <blockquote className="border-l-4 border-primary pl-4 italic text-lg text-foreground">
                  "The best among you are those who learn the Quran and teach it."
                </blockquote>
                <p className="text-muted-foreground text-sm font-medium">— Sahih Bukhari</p>
                <blockquote className="border-l-4 border-primary pl-4 italic text-lg text-foreground">
                  "Seeking knowledge is an obligation upon every Muslim."
                </blockquote>
                <p className="text-muted-foreground text-sm font-medium">— Sunan Ibn Majah</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover-elevate bg-card border-border/50 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-primary/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <span className="text-xl">🤲</span>
                </div>
                <CardTitle className="font-serif text-xl text-primary">Basic Dua</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-primary mb-2">Dua for Knowledge</h4>
                  <p className="text-xl font-serif text-right mb-2" dir="rtl">رَّبِّ زِدْنِي عِلْمًا</p>
                  <p className="italic text-muted-foreground text-sm">"Rabbi zidni 'ilma" — O my Lord, increase me in knowledge.</p>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-2">Before Starting Any Work</h4>
                  <p className="text-xl font-serif text-right mb-2" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
                  <p className="italic text-muted-foreground text-sm">"Bismillahir Rahmanir Rahim" — In the name of Allah, the Entirely Merciful, the Especially Merciful.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Miracles of Islam Section */}
      <section className="mb-16">
        <SectionHeader 
          title="Miracles of Islam" 
          subtitle="Divine signs that strengthen our faith and connection with Allah."
          centered
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: "The Splitting of the Moon", 
              desc: "A profound miracle performed by Prophet Muhammad (SAW) when the moon was split by divine will.", 
              icon: "🌙" 
            },
            { 
              title: "The Ark of Nooh (AS)", 
              desc: "The saving of the believers and pairs of animals through the divine command given to Nooh (AS).", 
              icon: "🚢" 
            },
            { 
              title: "Water from the Fingers", 
              desc: "Pure water gushing from the fingers of the Prophet (SAW) to quench the thirst of thousands.", 
              icon: "💧" 
            },
            { 
              title: "Fire turned Cool", 
              desc: "Allah commanded the fire to be cool and safe for Prophet Ibrahim (AS) when he was cast into it.", 
              icon: "🔥" 
            },
            { 
              title: "The Quran", 
              desc: "The ultimate and living miracle of Islam, preserved perfectly in its original form for over 1400 years.", 
              icon: "📖" 
            },
            { 
              title: "Miraculous Provision", 
              desc: "The divine table spread sent down for the disciples of Isa (AS) and the provision of Maryam (AS).", 
              icon: "🍱" 
            }
          ].map((miracle, idx) => (
            <Card key={idx} className="hover-elevate bg-card border-border/50 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden">
              <CardHeader className="text-center pt-8">
                <div className="text-4xl mb-4">{miracle.icon}</div>
                <CardTitle className="font-serif text-xl text-primary">{miracle.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center pb-8">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {miracle.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Prayer Times Section */}
      <section className="mb-16">
        <SectionHeader 
          title="Daily Prayer Times" 
          subtitle="Stay mindful of your daily prayers with accurate timings and Rakat information."
          centered
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { name: "Fajr", time: "5:30 AM", rakat: "4 Rakat (2 Sunnah, 2 Fard)", icon: "🌅" },
            { name: "Dhuhr", time: "12:45 PM", rakat: "12 Rakat (4 Sunnah, 4 Fard, 2 Sunnah, 2 Nafl)", icon: "☀️" },
            { name: "Asr", time: "4:30 PM", rakat: "8 Rakat (4 Sunnah, 4 Fard)", icon: "🌤️" },
            { name: "Maghrib", time: "6:15 PM", rakat: "7 Rakat (3 Fard, 2 Sunnah, 2 Nafl)", icon: "🌇" },
            { name: "Isha", time: "8:00 PM", rakat: "17 Rakat (4 Sunnah, 4 Fard, 2 Sunnah, 2 Nafl, 3 Witr, 2 Nafl)", icon: "🌙" },
          ].map((prayer, idx) => (
            <Card key={idx} className="hover-elevate bg-card border-border/50 shadow-sm text-center p-6 rounded-2xl">
              <div className="text-3xl mb-3">{prayer.icon}</div>
              <h4 className="font-serif text-lg font-bold text-primary mb-1">{prayer.name}</h4>
              <p className="text-accent font-bold mb-2">{prayer.time}</p>
              <p className="text-xs text-muted-foreground leading-tight">{prayer.rakat}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Section: Founder & Student Success */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-bold text-primary">Our Legacy & Founder</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded by <span className="font-semibold text-primary">Mufti Imamuddin Jamia</span>, our Madrasa has been a beacon of light since 1991. 
              Under his visionary leadership, many students have successfully become <span className="font-semibold">Hafiza</span> and <span className="font-semibold">Alima</span>, spreading the message of Islam across the globe.
            </p>
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h4 className="font-bold text-primary mb-2">Current Strength</h4>
              <p className="text-muted-foreground">Currently, we have approximately <span className="font-bold text-primary">150 students</span> pursuing their education in a nurturing environment.</p>
            </div>
            <p className="text-muted-foreground">
              We are dedicated to helping poor students by providing them with free education and essential resources, ensuring that sacred knowledge is accessible to everyone regardless of their financial background.
            </p>
          </motion.div>
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video md:aspect-auto md:h-full">
            <img src={banner2} alt="Students studying" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-primary/10" />
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="mb-16">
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
