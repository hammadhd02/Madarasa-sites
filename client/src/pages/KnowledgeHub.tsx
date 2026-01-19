import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, HelpCircle, Star, BookOpen, Sparkles, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const miracles = [
  {
    title: "The Splitting of the Moon",
    description: "One of the most profound miracles performed by Prophet Muhammad (SAW) when the unbelievers of Makkah challenged him. By the will of Allah, the moon split into two distinct parts.",
    icon: "🌙",
  },
  {
    title: "The Ark of Nooh (AS)",
    description: "The massive ship built by Prophet Nooh (AS) by Allah's command, which saved the believers and pairs of every animal from the Great Flood, signifying divine protection.",
    icon: "🚢",
  },
  {
    title: "Water from the Fingers",
    description: "During times of extreme thirst in the desert, water gushed forth from between the fingers of Prophet Muhammad (SAW), allowing thousands of companions to drink and perform wudu.",
    icon: "💧",
  },
  {
    title: "The Fire that was Cool",
    description: "When Prophet Ibrahim (AS) was thrown into a massive fire by Nimrod, Allah commanded the fire: 'O fire, be coolness and safety for Ibrahim.' He walked out completely unharmed.",
    icon: "🔥",
  }
];

const khulafa = [
  {
    name: "Abu Bakr As-Siddiq (RA)",
    role: "The First Caliph",
    desc: "Known as 'As-Siddiq' (The Truthful). He consolidated the Islamic state after the Prophet (SAW) and preserved the unity of the Ummah.",
  },
  {
    name: "Umar ibn Al-Khattab (RA)",
    role: "The Second Caliph",
    desc: "Known as 'Al-Farooq' (The Distinguisher). Under his rule, the Islamic empire expanded vastly, and he established judicial and administrative systems.",
  },
  {
    name: "Uthman ibn Affan (RA)",
    role: "The Third Caliph",
    desc: "Known as 'Dhun-Nurayn' (Possessor of Two Lights). He oversaw the final compilation of the Quran into a single standard volume used today.",
  },
  {
    name: "Ali ibn Abi Talib (RA)",
    role: "The Fourth Caliph",
    desc: "The cousin and son-in-law of the Prophet (SAW). Known for his immense courage, wisdom, and deep knowledge of Islamic jurisprudence.",
  },
  {
    name: "Hasan ibn Ali (RA)",
    role: "The Fifth Caliph",
    desc: "He ruled for a brief period before voluntarily stepping down to reconcile the two major factions of Muslims, fulfilling the Prophet's prophecy of peace.",
  }
];

const quizQuestions = [
  {
    question: "Who was known as 'As-Siddiq'?",
    options: ["Umar (RA)", "Abu Bakr (RA)", "Uthman (RA)", "Ali (RA)"],
    correct: 1
  },
  {
    question: "Which Prophet's fire was turned cool by Allah?",
    options: ["Musa (AS)", "Nooh (AS)", "Ibrahim (AS)", "Isa (AS)"],
    correct: 2
  },
  {
    question: "How many Khulafa-e-Rashideen are there in total?",
    options: ["3", "4", "5", "6"],
    correct: 2
  }
];

export default function KnowledgeHub() {
  const [activeQuiz, setActiveQuiz] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (idx === quizQuestions[step].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (step < quizQuestions.length - 1) {
        setStep(step + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  return (
    <Layout>
      <SectionHeader 
        title="Knowledge Hub" 
        subtitle="Explore the miracles of Islam and the history of the Rightly Guided Caliphs."
        centered
      />

      {/* Miracles Section */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="h-8 w-8 text-accent" />
          <h2 className="text-3xl font-serif font-bold text-primary">Miracles of Islam</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {miracles.map((miracle, idx) => (
            <Card key={idx} className="hover-elevate bg-card border-border/50 shadow-lg h-full overflow-hidden">
              <div className="h-2 bg-accent" />
              <CardHeader className="text-center pt-8">
                <div className="text-5xl mb-4">{miracle.icon}</div>
                <CardTitle className="font-serif text-xl text-primary">{miracle.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed text-center">
                  {miracle.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Khulafa Section */}
      <section className="mb-24 bg-primary/5 py-16 px-8 rounded-[3rem] border border-primary/10">
        <div className="flex items-center gap-3 mb-12 justify-center">
          <UserCheck className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-serif font-bold text-primary text-center">Khulafa-e-Rashideen</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {khulafa.map((khalifa, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-card p-8 rounded-3xl shadow-md border border-border/50 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-serif text-2xl font-bold mb-6">
                {idx + 1}
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-2">{khalifa.name}</h3>
              <Badge variant="outline" className="mb-4 text-accent border-accent/30">{khalifa.role}</Badge>
              <p className="text-muted-foreground text-sm leading-relaxed">{khalifa.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quiz Section */}
      <section className="max-w-3xl mx-auto mb-24">
        <Card className="rounded-[2.5rem] overflow-hidden shadow-2xl border-none">
          <div className="bg-primary p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" 
                 style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}>
            </div>
            <HelpCircle className="h-16 w-16 text-accent mx-auto mb-6 relative z-10" />
            <h2 className="text-3xl font-serif font-bold text-primary-foreground relative z-10">Test Your Knowledge</h2>
            <p className="text-primary-foreground/80 mt-2 relative z-10">Interactive Islamic Quiz</p>
          </div>
          <CardContent className="p-12">
            {!showResult ? (
              <div className="space-y-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-primary">Question {step + 1} of {quizQuestions.length}</span>
                  <div className="h-2 w-32 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-300" style={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }} />
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary leading-tight">
                  {quizQuestions[step].question}
                </h3>
                <div className="grid gap-4">
                  {quizQuestions[step].options.map((option, idx) => (
                    <Button
                      key={idx}
                      variant={selectedOption === idx ? (idx === quizQuestions[step].correct ? "default" : "destructive") : "outline"}
                      className={cn(
                        "h-16 rounded-2xl text-lg justify-start px-8 border-2 transition-all",
                        selectedOption === null && "hover:border-primary hover:bg-primary/5",
                        selectedOption === idx && "scale-105 shadow-lg"
                      )}
                      onClick={() => selectedOption === null && handleAnswer(idx)}
                      disabled={selectedOption !== null}
                    >
                      <span className="mr-4 opacity-50 font-bold">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                      {selectedOption === idx && (
                        <span className="ml-auto">
                          {idx === quizQuestions[step].correct ? <CheckCircle2 className="h-6 w-6" /> : <X className="h-6 w-6" />}
                        </span>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-6">
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-12 w-12 text-accent" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-primary">Congratulations!</h3>
                <p className="text-xl text-muted-foreground">
                  You scored <span className="font-bold text-primary">{score}</span> out of <span className="font-bold">{quizQuestions.length}</span>
                </p>
                <Button 
                  size="lg" 
                  className="rounded-2xl px-12 h-14 text-lg bg-primary hover:bg-primary/90"
                  onClick={() => {
                    setStep(0);
                    setScore(0);
                    setShowResult(false);
                    setSelectedOption(null);
                  }}
                >
                  Try Again
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </Layout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
