import { Mountain, Droplets, Thermometer, Compass, Waves } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import SectionTitle from "@/components/SectionTitle";
import PageHero from "@/components/PageHero";
import pyreneesImg from "@/assets/pyrenees.jpg";

const geoFacts = [
  {
    icon: Compass,
    title: "Joylashuvi",
    desc: "Pireney yarimoroli Yevropaning janubi-g'arbiy qismida joylashgan. Shimolda Fransiya, g'arbda Atlantika okeani, janubda va sharqda O'rta yer dengizi chegaralaydi.",
    delay: 0.1,
  },
  {
    icon: Mountain,
    title: "Pireney tog'lari",
    desc: "Pireney tog'lari yarimorolning shimoliy chegarasini tashkil etadi. Bu tog'lar Biskey ko'rfazidan O'rta yer dengizigacha cho'zilgan bo'lib, uzunligi 430 km ga yetadi.",
    delay: 0.2,
  },
  {
    icon: Droplets,
    title: "Asosiy daryolar",
    desc: "Tajo (Tejo) — yarimorolning eng uzun daryosi (1,007 km). Duero (Douro) daryosi ham muhim bo'lib, Porto shahri orqali Atlantika okeaniga quyiladi.",
    delay: 0.3,
  },
  {
    icon: Thermometer,
    title: "Iqlim",
    desc: "Yarimorolning ko'p qismi O'rta yer dengizi iqlimidir — issiq, quruq yozlar va iliq, yomg'irli qishlar xarakterli. Shimoliy qismda okean iqlimi hukmron.",
    delay: 0.4,
  },
  {
    icon: Waves,
    title: "Dengiz va okeanlar",
    desc: "G'arbdan Atlantika okeani, janub va sharqdan O'rta yer dengizi o'rab turadi. Jibraltar bo'g'ozi yarimorolni Afrikadan ajratadi — eng tor joyi atigi 14 km.",
    delay: 0.5,
  },
];

const Geography = () => {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Geografiya"
        subtitle="Pireney yarimorolining tabiiy xususiyatlari, tog'lari, daryolari va iqlimi"
        image={pyreneesImg}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionTitle title="Tabiiy Geografiya" subtitle="Yarimorolning asosiy geografik xususiyatlari" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {geoFacts.map((fact) => (
              <GlassCard key={fact.title} delay={fact.delay}>
                <fact.icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-display font-bold mb-3">{fact.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{fact.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionTitle title="Xarita" subtitle="Pireney yarimorolining joylashuvi" />
          <GlassCard hover={false} className="overflow-hidden">
            <img
              src={pyreneesImg}
              alt="Pireney tog'lari"
              className="w-full h-64 lg:h-96 object-cover rounded-xl"
            />
            <div className="mt-6">
              <h3 className="font-display font-bold text-lg mb-2">Pireney tog'lari</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Pireney tog'lari Ispaniya va Fransiya orasidagi tabiiy chegarani hosil qiladi. Bu
                tog'lar Andorra kichik davlatini ham o'z ichiga oladi. Eng baland nuqtasi — Aneto
                cho'qqisi (3,404 m).
              </p>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default Geography;
