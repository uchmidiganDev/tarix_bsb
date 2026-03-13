import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  gradient?: "spain" | "portugal" | "combined";
}

const SectionTitle = ({ title, subtitle, gradient = "combined" }: SectionTitleProps) => {
  const gradientClass = {
    spain: "gradient-text-spain",
    portugal: "gradient-text-portugal",
    combined: "gradient-text-combined",
  }[gradient];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center mb-12 lg:mb-16"
    >
      <h2 className={`text-3xl lg:text-5xl font-display font-bold ${gradientClass} mb-4`}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
