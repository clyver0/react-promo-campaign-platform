import { motion } from "motion/react";
import { Animation } from "../data/Animation";

const Container = ({
  children,
  className = "",
  delay = 0,
  animate = true,
  secondary = false,
  reverse = false,
}) => {
  return (
    <motion.div
      {...(animate ? Animation(delay) : {})}
      className={`container-main ${
        !secondary ? " container-primary" : "container-secondary"
      }      ${className} ${reverse ? "container-reverse" : ""}`}
    >
      {children}
    </motion.div>
  );
};

export default Container;
