import { Users, MapPin, Globe, Building } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import SectionTitle from "@/components/SectionTitle";
import PageHero from "@/components/PageHero";
import lisbonImg from "@/assets/lisbon.jpg";
import portoImg from "@/assets/porto.jpg";
import faroImg from "@/assets/faro.jpg";
import portugueseFoodImg from "@/assets/portuguese-food.jpg";
import fadoImg from "@/assets/fado.jpg";

const cities = [
  { name: "Lissabon", desc: "Portugaliyaning poytaxti va eng katta shahri. Yettita tepalik ustida joylashgan, tramvaylari va Alfama mahallasi bilan mashhur.", img: lisbonImg },
  { name: "Porto", desc: "Portugaliyaning ikkinchi katta shahri. Port vinining vatani va Duero daryosi bo'yidagi go'zal me'morchilik.", img: portoImg },
  { name: "Faro", desc: "Algarve mintaqasining poytaxti. Oltin qirg'oqlar, moviy suv va ajoyib tabiiy manzaralar bilan tanilgan.", img: faroImg },
];

const Portugal = () => {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Portugaliya"
        subtitle="Buyuk kashfiyotchilar yurdi, fado musiqasi va noyob madaniyat"
        gradient="portugal"
        image={lisbonImg}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: MapPin, label: "Poytaxt", value: "Lissabon" },
              { icon: Globe, label: "Til", value: "Portugal tili" },
              { icon: Users, label: "Aholi", value: "~10.3 million" },
              { icon: Building, label: "Maydon", value: "92,212 km²" },
            ].map((fact, i) => (
              <GlassCard key={fact.label} delay={i * 0.1}>
                <fact.icon className="w-6 h-6 text-accent mb-2" />
                <p className="text-xs text-muted-foreground">{fact.label}</p>
                <p className="font-display font-bold">{fact.value}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionTitle title="Mashhur Shaharlar" gradient="portugal" />
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {cities.map((city, i) => (
              <GlassCard key={city.name} delay={i * 0.1} className="p-0 overflow-hidden">
                <img src={city.img} alt={city.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-2">{city.name}</h3>
                  <p className="text-muted-foreground text-sm">{city.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionTitle title="Madaniyat va Taomlar" gradient="portugal" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <GlassCard delay={0.1} className="p-0 overflow-hidden">
              <img src={fadoImg} alt="Fado" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-2">Fado musiqasi</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Fado — Portugaliyaning an'anaviy musiqa janri bo'lib, "saudade" (sog'inch) tuyg'usini
                  ifodalaydi. Lissabon ko'chalarida paydo bo'lgan bu musiqa UNESCO merosiga kiritilgan.
                </p>
              </div>
            </GlassCard>
            <GlassCard delay={0.2} className="p-0 overflow-hidden">
              <img src={portugueseFoodImg} alt="Pastéis de Nata" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-2">Taomlar</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Pastéis de Nata — Portugaliyaning eng mashhur shirinligi. Bacalhau (tuzlangan treska
                  baliq) 365 xil retseptda tayyorlanadi. Portugal oshxonasi dengiz mahsulotlari bilan boy.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard delay={0.1}>
              <h3 className="text-xl font-display font-bold mb-3">🎉 Bayramlar</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong>Festa de São João</strong> — Porto shahridagi eng katta bayram</li>
                <li><strong>Carnaval</strong> — Rang-barang karnaval festivallari</li>
                <li><strong>Festa dos Tabuleiros</strong> — Non festivali (Tomar)</li>
              </ul>
            </GlassCard>
            <GlassCard delay={0.2}>
              <h3 className="text-xl font-display font-bold mb-3">💼 Iqtisodiyot</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Portugaliya turizm, to'qimachilik, vinobchilik va texnologiya sohalarida
                rivojlangan. Porto shahri port vino ishlab chiqarish markazi. Lissabon esa
                Yevropaning texnologiya startaplari markaziga aylanmoqda.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portugal;
