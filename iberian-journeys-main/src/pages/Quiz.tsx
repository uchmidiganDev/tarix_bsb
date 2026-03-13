import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";

const questions = [
  { q: "Ispaniyaning poytaxti qaysi shahar?", options: ["Barselona", "Madrid", "Sevilya", "Valensiya"], correct: 1 },
  { q: "Portugaliyaning eng mashhur musiqa janri nima?", options: ["Flamenko", "Samba", "Fado", "Tango"], correct: 2 },
  { q: "Pireney tog'lari qaysi mamlakatlarni ajratadi?", options: ["Ispaniya va Portugaliya", "Ispaniya va Fransiya", "Portugaliya va Fransiya", "Italiya va Fransiya"], correct: 1 },
  { q: "Paelya taomi qaysi shaharda paydo bo'lgan?", options: ["Madrid", "Barselona", "Sevilya", "Valensiya"], correct: 3 },
  { q: "Portugaliyaning poytaxti qaysi shahar?", options: ["Porto", "Faro", "Lissabon", "Braga"], correct: 2 },
  { q: "Alhambra saroyi qaysi shaharda joylashgan?", options: ["Madrid", "Granada", "Sevilya", "Kordova"], correct: 1 },
  { q: "Port vino qaysi shaharda ishlab chiqariladi?", options: ["Lissabon", "Faro", "Porto", "Braga"], correct: 2 },
  { q: "Kolumb Amerikani nechanchi yilda kashf etgan?", options: ["1453", "1492", "1500", "1520"], correct: 1 },
  { q: "Pireney yarimorolining eng uzun daryosi qaysi?", options: ["Duero", "Gvadalkivir", "Tajo", "Ebro"], correct: 2 },
  { q: "Qaysi mamlakat maydoni jihatidan kattaroq?", options: ["Portugaliya", "Ispaniya", "Teng", "Noma'lum"], correct: 1 },
];

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[current].correct) {
      setScore((s) => s + 1);
    }
  };

  const next = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  };

  return (
    <div className="min-h-screen">
      <PageHero
        title="Viktorina"
        subtitle="Ispaniya va Portugaliya haqidagi bilimlaringizni sinab ko'ring!"
      />

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <AnimatePresence mode="wait">
            {finished ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <Trophy className="w-16 h-16 text-spain-amber mx-auto mb-6" />
                <h2 className="text-3xl font-display font-bold mb-4">Natija</h2>
                <p className="text-6xl font-display font-bold gradient-text-combined mb-4">
                  {score}/{questions.length}
                </p>
                <p className="text-muted-foreground mb-8">
                  {score >= 8
                    ? "Ajoyib! Siz haqiqiy ekspertsiz! 🎉"
                    : score >= 5
                    ? "Yaxshi natija! Bilimlaringiz mustahkam. 👍"
                    : "Yomon emas! Ko'proq o'rganishni davom eting. 📚"}
                </p>
                <button
                  onClick={restart}
                  className="gradient-spain px-8 py-3 rounded-2xl font-semibold text-primary-foreground inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <RotateCcw className="w-4 h-4" /> Qayta boshlash
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="glass-card p-8"
              >
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-muted-foreground">
                    Savol {current + 1}/{questions.length}
                  </span>
                  <span className="text-sm font-semibold gradient-text-combined">
                    Ball: {score}
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2 mb-8">
                  <div
                    className="gradient-spain h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                  />
                </div>

                <h3 className="text-xl font-display font-bold mb-6">{questions[current].q}</h3>

                <div className="space-y-3">
                  {questions[current].options.map((opt, idx) => {
                    let variant = "glass-card hover:border-primary/50 cursor-pointer";
                    if (answered) {
                      if (idx === questions[current].correct) variant = "glass-card border-accent bg-accent/10";
                      else if (idx === selected) variant = "glass-card border-destructive bg-destructive/10";
                      else variant = "glass-card opacity-50";
                    }
                    return (
                      <motion.button
                        key={idx}
                        whileHover={!answered ? { scale: 1.02 } : undefined}
                        whileTap={!answered ? { scale: 0.98 } : undefined}
                        onClick={() => handleAnswer(idx)}
                        className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between ${variant}`}
                      >
                        <span className="text-sm font-medium">{opt}</span>
                        {answered && idx === questions[current].correct && (
                          <CheckCircle className="w-5 h-5 text-accent" />
                        )}
                        {answered && idx === selected && idx !== questions[current].correct && (
                          <XCircle className="w-5 h-5 text-destructive" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex justify-end"
                  >
                    <button
                      onClick={next}
                      className="gradient-spain px-6 py-3 rounded-xl font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      {current + 1 >= questions.length ? "Natijani ko'rish" : "Keyingi savol →"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default Quiz;
