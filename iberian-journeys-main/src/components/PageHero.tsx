import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle: string;
  gradient?: "spain" | "portugal" | "combined";
  image?: string;
}

const PageHero = ({ title, subtitle, gradient = "combined", image }: PageHeroProps) => {
  const gradientClass = {
    spain: "gradient-text-spain",
    portugal: "gradient-text-portugal",
    combined: "gradient-text-combined",
  }[gradient];

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
      )}
      <div className="container mx-auto px-4 relative z-10 text-center py-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`text-4xl md:text-6xl lg:text-7xl font-display font-bold ${gradientClass} mb-6`}
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
};

export default PageHero;
