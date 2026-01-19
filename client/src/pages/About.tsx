import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <SectionHeader 
          title="About Jamia Islamia Ehya-ul-Uloom niswa" 
          subtitle="Our history, mission, and vision for the future."
          centered
        />

        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.2 }}
        >
          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-primary/5 p-8 rounded-3xl border border-primary/10"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-foreground/80 leading-relaxed">
                To provide high-quality Islamic education that empowers individuals to lead lives of purpose, integrity, and service. We strive to make sacred knowledge accessible and relevant to the modern world.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-accent/10 p-8 rounded-3xl border border-accent/20"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-foreground/80 leading-relaxed">
                A community illuminated by knowledge and character, where every student becomes a beacon of light for their families and society at large.
              </p>
            </motion.div>
          </div>

          {/* History Section with Unsplash Image */}
          <div className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                {/* islamic architecture archway geometric */}
                <img 
                  src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800" 
                  alt="Madrasa Architecture" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our History</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Founded in 2010, Jamia Islamia Ehya-ul-Uloom niswa began as a small weekend school in a local community center. Through the dedication of our teachers and the support of our community, we have grown into a full-time institution serving hundreds of students.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Over the years, we have expanded our curriculum to include Quranic memorization, Arabic language, Fiqh, and contemporary Islamic studies, always maintaining our core values of sincerity (Ikhlas) and excellence (Ihsan).
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
