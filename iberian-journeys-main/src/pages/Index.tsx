import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Users, Globe, Sun, ArrowRight } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import SectionTitle from "@/components/SectionTitle";
import heroImg from "@/assets/hero-iberian.jpg";
import madridImg from "@/assets/madrid.jpg";
import lisbonImg from "@/assets/lisbon.jpg";

const quickFacts = [
  { icon: MapPin, label: "Joylashuv", value: "Janubi-g'arbiy Yevropa", delay: 0.1 },
  { icon: Users, label: "Aholisi", value: "~58 million", delay: 0.2 },
  { icon: Globe, label: "Tillar", value: "Ispan, Portugal", delay: 0.3 },
  { icon: Sun, label: "Iqlim", value: "O'rta yer dengizi", delay: 0.4 },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Pireney yarimoroli xaritasi" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold gradient-text-combined mb-6 leading-tight">
              Pireney Yarimoroli
              <br />
              Mamlakatlari
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Pireney yarimoroli — Yevropaning janubi-g'arbiy qismida joylashgan yarimor bo'lib,
              unda Ispaniya va Portugaliya davlatlari joylashgan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/spain"
                className="gradient-spain px-8 py-4 rounded-2xl font-semibold text-primary-foreground inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Ispaniya <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portugal"
                className="gradient-portugal px-8 py-4 rounded-2xl font-semibold text-primary-foreground inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Portugaliya <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating cards */}
        <motion.div
          className="absolute bottom-10 left-10 glass-card p-4 hidden lg:block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <p className="text-sm font-semibold">🇪🇸 Ispaniya</p>
          <p className="text-xs text-muted-foreground">Madrid — Poytaxt</p>
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 glass-card p-4 hidden lg:block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        >
          <p className="text-sm font-semibold">🇵🇹 Portugaliya</p>
          <p className="text-xs text-muted-foreground">Lissabon — Poytaxt</p>
        </motion.div>
      </section>

      {/* Quick Facts */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title="Asosiy Ma'lumotlar" subtitle="Pireney yarimoroli haqida qisqacha" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickFacts.map((fact) => (
              <GlassCard key={fact.label} delay={fact.delay}>
                <fact.icon className="w-8 h-8 text-spain-red mb-3" />
                <p className="text-sm text-muted-foreground">{fact.label}</p>
                <p className="text-lg font-display font-bold">{fact.value}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionTitle title="Pireney Yarimoroli" subtitle="Yevropaning eng janubi-g'arbiy yarimoroli" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <GlassCard delay={0.1}>
              <h3 className="text-xl font-display font-bold mb-3">Umumiy ma'lumot</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pireney yarimoroli (Iberiya yarimoroli) — Yevropaning janubi-g'arbiy qismida joylashgan
                yarimorol bo'lib, maydoni taxminan 583,254 km². Bu yerda ikki mustaqil davlat —
                Ispaniya va Portugaliya joylashgan. Shimolda Pireney tog'lari Fransiya bilan tabiiy
                chegara hosil qiladi.
              </p>
            </GlassCard>
            <GlassCard delay={0.2}>
              <h3 className="text-xl font-display font-bold mb-3">Tabiiy xususiyatlari</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yarimolrolning g'arbiy va janubiy qismlari Atlantika okeani va O'rta yer dengizi
                bilan o'ralgan. Iqlimi asosan O'rta yer dengizi iqlimi bo'lib, issiq yozlar va
                iliq qishlar xarakterlidir. Tajo, Duero va Gvadalkivir kabi yirik daryolar oqib
                o'tadi.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Country Cards */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title="Mamlakatlarni Kashf Eting" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-3xl overflow-hidden"
            >
              <img src={madridImg} alt="Madrid" className="w-full h-80 object-cover" />
              <div className="absolute inset-0 gradient-spain opacity-60" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-3xl font-display font-bold text-primary-foreground mb-2">Ispaniya</h3>
                <p className="text-primary-foreground/80 mb-4">Flamenko, paelya va boy tarix mamlakati</p>
                <Link
                  to="/spain"
                  className="inline-flex items-center gap-2 text-primary-foreground font-semibold group-hover:gap-3 transition-all"
                >
                  Batafsil <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-3xl overflow-hidden"
            >
              <img src={lisbonImg} alt="Lisbon" className="w-full h-80 object-cover" />
              <div className="absolute inset-0 gradient-portugal opacity-60" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-3xl font-display font-bold text-primary-foreground mb-2">Portugaliya</h3>
                <p className="text-primary-foreground/80 mb-4">Fado musiqasi, pasteysh va kashfiyotlar yurdi</p>
                <Link
                  to="/portugal"
                  className="inline-flex items-center gap-2 text-primary-foreground font-semibold group-hover:gap-3 transition-all"
                >
                  Batafsil <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
