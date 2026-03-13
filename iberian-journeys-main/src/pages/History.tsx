import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";

const events = [
  { year: "Mil. avval", title: "Qadimgi tsivilizatsiyalar", desc: "Finikiyaliklar, greklarva kartageniklar yarimorolga kelib, savdo koloniyalarini tashkil etishdi. Iberlar va keltlar mahalliy xalqlar edi.", side: "left" },
  { year: "Mil. avval 218", title: "Rim imperiyasi", desc: "Rimliklar Ispaniyani bosib olishdi va uni Hispania deb atashdi. Rimliklar yo'llar, ko'priklar va shaharlar qurdilar. Bu davr 600 yildan ortiq davom etdi.", side: "right" },
  { year: "711", title: "Mavr bosqini", desc: "Shimoliy Afrikadan kelgan mavrlar yarimorolni bosib olishdi. Ular me'morchilik, fan va madaniyatda katta iz qoldirdilar. Alhambra saroyi shu davrda qurilgan.", side: "left" },
  { year: "1139", title: "Portugaliya mustaqilligi", desc: "Alfonso I Portugaliyani mustaqil qirollik deb e'lon qildi. Bu Yevropadagi eng qadimiy chegaralarga ega davlatlardan biri.", side: "right" },
  { year: "1469", title: "Ispaniya birlashishi", desc: "Ferdinand va Izabella turmush qurib, Kastiliya va Aragon qirolliklarini birlashtirdilar. 1492-yilda Granadadagi oxirgi mavr qal'asi ham tushdi.", side: "left" },
  { year: "1492", title: "Buyuk kashfiyotlar boshlanishi", desc: "Kolumb Amerikani kashf etdi. Ispaniya va Portugaliya dunyoning eng kuchli dengiz imperiyalariga aylandi. Magellanning dunyo atrofi sayohati ham shu davrga to'g'ri keladi.", side: "right" },
  { year: "1500-1700", title: "Oltin asr", desc: "Ispaniya va Portugaliya dunyoning eng boy va kuchli davlatlariga aylandi. Mustamlakalar Janubiy Amerika, Afrika va Osiyoda kengaydi.", side: "left" },
  { year: "1900-yillar", title: "Zamonaviy davr", desc: "Har ikkala mamlakat ham demokratiyaga o'tdi. 1986-yilda Yevropa Ittifoqiga a'zo bo'lishdi. Bugun ular rivojlangan demokratik davlatlar sifatida taniladi.", side: "right" },
];

const History = () => {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Tarix"
        subtitle="Pireney yarimorolining boy tarixi — qadimgi davrdan zamonaviy davrgacha"
      />

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="relative">
            {/* Timeline line */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
              className="absolute left-1/2 -translate-x-0.5 w-1 gradient-spain rounded-full hidden md:block"
            />
            <div className="absolute left-4 top-0 bottom-0 w-1 gradient-spain rounded-full md:hidden" />

            <div className="space-y-12">
              {events.map((event, i) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: event.side === "left" ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    event.side === "left" ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Mobile dot */}
                  <div className="absolute left-4 -translate-x-1/2 w-4 h-4 rounded-full gradient-spain border-4 border-background z-10 md:hidden" />

                  <div className={`flex-1 pl-10 md:pl-0 ${event.side === "left" ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="glass-card p-6">
                      <span className="text-sm font-bold gradient-text-combined">{event.year}</span>
                      <h3 className="text-lg font-display font-bold mt-1 mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{event.desc}</p>
                    </div>
                  </div>

                  {/* Desktop dot */}
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full gradient-spain border-4 border-background z-10" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default History;
