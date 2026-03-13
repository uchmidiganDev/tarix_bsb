import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

import madridImg from "@/assets/madrid.jpg";
import barcelonaImg from "@/assets/barcelona.jpg";
import valenciaImg from "@/assets/valencia.jpg";
import sevilleImg from "@/assets/seville.jpg";
import lisbonImg from "@/assets/lisbon.jpg";
import portoImg from "@/assets/porto.jpg";
import faroImg from "@/assets/faro.jpg";
import alhambraImg from "@/assets/alhambra.jpg";
import belemImg from "@/assets/belem.jpg";
import spanishFoodImg from "@/assets/spanish-food.jpg";
import portugueseFoodImg from "@/assets/portuguese-food.jpg";
import flamencoImg from "@/assets/flamenco.jpg";
import fadoImg from "@/assets/fado.jpg";
import pyreneesImg from "@/assets/pyrenees.jpg";

const images = [
  { src: madridImg, title: "Madrid", category: "Ispaniya" },
  { src: barcelonaImg, title: "Barselona", category: "Ispaniya" },
  { src: lisbonImg, title: "Lissabon", category: "Portugaliya" },
  { src: portoImg, title: "Porto", category: "Portugaliya" },
  { src: alhambraImg, title: "Alhambra", category: "Ispaniya" },
  { src: belemImg, title: "Belem minorasi", category: "Portugaliya" },
  { src: valenciaImg, title: "Valensiya", category: "Ispaniya" },
  { src: sevilleImg, title: "Sevilya", category: "Ispaniya" },
  { src: faroImg, title: "Faro (Algarve)", category: "Portugaliya" },
  { src: flamencoImg, title: "Flamenko", category: "Madaniyat" },
  { src: fadoImg, title: "Fado musiqasi", category: "Madaniyat" },
  { src: spanishFoodImg, title: "Ispan taomlari", category: "Taomlar" },
  { src: portugueseFoodImg, title: "Portugal taomlari", category: "Taomlar" },
  { src: pyreneesImg, title: "Pireney tog'lari", category: "Tabiat" },
];

const categories = ["Hammasi", "Ispaniya", "Portugaliya", "Madaniyat", "Taomlar", "Tabiat"];

const Gallery = () => {
  const [filter, setFilter] = useState("Hammasi");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = filter === "Hammasi" ? images : images.filter((img) => img.category === filter);

  return (
    <div className="min-h-screen">
      <PageHero title="Galereya" subtitle="Ispaniya va Portugaliyaning eng go'zal joylari" />

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? "gradient-spain text-primary-foreground"
                    : "glass-card hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.title}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="relative rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() => setSelected(i)}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-48 lg:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div>
                      <p className="text-primary-foreground font-display font-bold text-sm">{img.title}</p>
                      <p className="text-primary-foreground/70 text-xs">{img.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-primary-foreground hover:opacity-70 transition-opacity"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={filtered[selected]?.src}
                alt={filtered[selected]?.title}
                className="w-full rounded-2xl"
              />
              <div className="mt-4 text-center">
                <p className="text-primary-foreground font-display font-bold text-xl">
                  {filtered[selected]?.title}
                </p>
                <p className="text-primary-foreground/60">{filtered[selected]?.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
