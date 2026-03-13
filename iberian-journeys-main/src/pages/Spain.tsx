import { Users, MapPin, Globe, Building } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import SectionTitle from "@/components/SectionTitle";
import PageHero from "@/components/PageHero";
import madridImg from "@/assets/madrid.jpg";
import barcelonaImg from "@/assets/barcelona.jpg";
import valenciaImg from "@/assets/valencia.jpg";
import sevilleImg from "@/assets/seville.jpg";
import spanishFoodImg from "@/assets/spanish-food.jpg";
import flamencoImg from "@/assets/flamenco.jpg";

const cities = [
  { name: "Madrid", desc: "Ispaniyaning poytaxti va eng katta shahri. Prado muzeyi, Qirollik saroyi bilan mashhur.", img: madridImg },
  { name: "Barselona", desc: "Kataloniya viloyatining poytaxti. Gaudi me'morchiligi va Sagrada Familiya bilan tanilgan.", img: barcelonaImg },
  { name: "Valensiya", desc: "O'rta yer dengizi sohilidagi go'zal shahar. Paelya taomining vatani.", img: valenciaImg },
  { name: "Sevilya", desc: "Andaluziya viloyatining poytaxti. Flamenko raqsi va Alkazar saroyi bilan mashhur.", img: sevilleImg },
];

const Spain = () => {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Ispaniya"
        subtitle="Flamenko, paelya va boy madaniy merosga ega Yevropa mamlakati"
        gradient="spain"
        image={madridImg}
      />

      {/* Quick facts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: MapPin, label: "Poytaxt", value: "Madrid" },
              { icon: Globe, label: "Til", value: "Ispan tili" },
              { icon: Users, label: "Aholi", value: "~47 million" },
              { icon: Building, label: "Maydon", value: "505,990 km²" },
            ].map((fact, i) => (
              <GlassCard key={fact.label} delay={i * 0.1}>
                <fact.icon className="w-6 h-6 text-spain-red mb-2" />
                <p className="text-xs text-muted-foreground">{fact.label}</p>
                <p className="font-display font-bold">{fact.value}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionTitle title="Mashhur Shaharlar" gradient="spain" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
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

      {/* Culture & Food */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionTitle title="Madaniyat va Taomlar" gradient="spain" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <GlassCard delay={0.1} className="p-0 overflow-hidden">
              <img src={flamencoImg} alt="Flamenko" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-2">Flamenko</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Flamenko — Ispaniyaning eng mashhur raqsi va musiqa janri. Andaluziya mintaqasida
                  paydo bo'lgan bu san'at UNESCO nomoddiy madaniy meros ro'yxatiga kiritilgan.
                </p>
              </div>
            </GlassCard>
            <GlassCard delay={0.2} className="p-0 overflow-hidden">
              <img src={spanishFoodImg} alt="Paelya" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-2">Paelya va taomlar</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Paelya — Ispaniyaning eng mashhur taomi. Valensiyada paydo bo'lgan bu guruch taomi
                  dengiz mahsulotlari, go'sht va sabzavotlar bilan tayyorlanadi. Tapas ham juda mashhur.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Economy & Festivals */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard delay={0.1}>
              <h3 className="text-xl font-display font-bold mb-3">🎉 Bayramlar</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong>La Tomatina</strong> — Pomidor festivali (Bunyol shahri)</li>
                <li><strong>San Fermin</strong> — Buqalar yugurishilari (Pamplona)</li>
                <li><strong>Las Fallas</strong> — Yong'in festivali (Valensiya)</li>
                <li><strong>Semana Santa</strong> — Muqaddas hafta bayramlari</li>
              </ul>
            </GlassCard>
            <GlassCard delay={0.2}>
              <h3 className="text-xl font-display font-bold mb-3">💼 Iqtisodiyot</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ispaniya Yevropa Ittifoqining to'rtinchi eng katta iqtisodiyotiga ega. Turizm
                asosiy daromad manbalaridan biri — yiliga 80 milliondan ortiq sayyoh tashrif
                buyuradi. Avtomobil sanoati, qishloq xo'jaligi va xizmat ko'rsatish sohasi ham rivojlangan.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Spain;
