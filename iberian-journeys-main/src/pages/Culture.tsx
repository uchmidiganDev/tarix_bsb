import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionTitle from "@/components/SectionTitle";
import PageHero from "@/components/PageHero";
import spanishFoodImg from "@/assets/spanish-food.jpg";
import portugueseFoodImg from "@/assets/portuguese-food.jpg";
import flamencoImg from "@/assets/flamenco.jpg";
import fadoImg from "@/assets/fado.jpg";

const comparisons = [
  {
    category: "🍽️ Taomlar",
    spain: { title: "Ispan oshxonasi", items: ["Paelya — guruch taomi", "Tapas — kichik taomlar", "Gazpacho — sovuq sho'rva", "Churros — shirinlik"] },
    portugal: { title: "Portugal oshxonasi", items: ["Bacalhau — tuzlangan baliq", "Pastéis de Nata — tuxum tart", "Caldo Verde — karam sho'rvasi", "Francesinha — sendvich"] },
  },
  {
    category: "🎵 Musiqa",
    spain: { title: "Flamenko", items: ["Andaluziyada paydo bo'lgan", "Gitara va raqsga asoslangan", "Ehtirosli va dramatik", "UNESCO merosi"] },
    portugal: { title: "Fado", items: ["Lissabonda paydo bo'lgan", "Sog'inch hissini ifodalaydi", "Gitara jo'rligida kuylanadi", "UNESCO merosi"] },
  },
  {
    category: "🎊 Bayramlar",
    spain: { title: "Ispan bayramlari", items: ["La Tomatina — pomidor urushi", "San Fermin — buqalar poygasi", "Las Fallas — yong'in festivali", "Semana Santa"] },
    portugal: { title: "Portugal bayramlari", items: ["São João — Porto festivali", "Carnaval — karnaval", "Santos Populares — avliyo bayramlari", "Festa dos Tabuleiros"] },
  },
  {
    category: "🏛️ An'analar",
    spain: { title: "Ispan an'analari", items: ["Siesta — tushlik dam olish", "Futbol — milliy sevgi", "Buqalar kurashi (tarixiy)", "Oilaviy yig'inlar"] },
    portugal: { title: "Portugal an'analari", items: ["Saudade — sog'inch tuyg'usi", "Azulejo — kafel san'ati", "Port vino madaniyati", "Dengizchilik an'analari"] },
  },
];

const Culture = () => {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Madaniyat Taqqoslash"
        subtitle="Ispaniya va Portugaliya madaniyatlarini yonma-yon taqqoslang"
      />

      {/* Image comparison */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 gap-4 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
            >
              <img src={flamencoImg} alt="Flamenko" className="w-full h-40 lg:h-64 object-cover" />
              <div className="gradient-spain p-4">
                <p className="text-primary-foreground font-display font-bold text-center">🇪🇸 Ispaniya</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
            >
              <img src={fadoImg} alt="Fado" className="w-full h-40 lg:h-64 object-cover" />
              <div className="gradient-portugal p-4">
                <p className="text-primary-foreground font-display font-bold text-center">🇵🇹 Portugaliya</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparisons */}
      {comparisons.map((comp, idx) => (
        <section key={comp.category} className={`py-16 ${idx % 2 === 0 ? "bg-secondary/30" : ""}`}>
          <div className="container mx-auto px-4 max-w-5xl">
            <SectionTitle title={comp.category} />
            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard delay={0.1} className="border-l-4 border-l-spain-red">
                <h3 className="font-display font-bold text-lg mb-4 gradient-text-spain">{comp.spain.title}</h3>
                <ul className="space-y-2">
                  {comp.spain.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-spain-red mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
              <GlassCard delay={0.2} className="border-l-4 border-l-accent">
                <h3 className="font-display font-bold text-lg mb-4 gradient-text-portugal">{comp.portugal.title}</h3>
                <ul className="space-y-2">
                  {comp.portugal.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Culture;
