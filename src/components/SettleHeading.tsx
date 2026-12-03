import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function SettleHeading({ children, className }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <h2 className={className}>{children}</h2>;
  }

  // The h2 itself stays put and is what the viewport observes; only its inner
  // span moves. Observing the moving heading made it oscillate at the top edge.
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: false, amount: 0.6 }}
    >
      <motion.span
        className="settle"
        variants={{ hidden: { y: 36 }, shown: { y: 0 } }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </motion.h2>
  );
}
