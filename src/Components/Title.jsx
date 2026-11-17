import { motion } from "motion/react";
import { Animation } from "../data/Animation";

const NIVEIS = { 1: "h1", 2: "h2", 3: "h3" };

export const Title = ({ className = "", boxClassName = "", alt, titleImg, color = "primary", nivel = 1 }) => {
  const Heading = NIVEIS[nivel] ?? "h1";
  const variantClass = `title-${color}`;

  if (!titleImg) return null;

  return (
    <motion.div className={boxClassName} {...Animation()}>
      <Heading className="m-0">
        <img className={`title ${className} ${variantClass}`} src={titleImg} alt={alt} />
      </Heading>
    </motion.div>
  );
};
