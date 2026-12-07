import { m } from 'framer-motion';

const variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

/** Lightweight scroll-reveal wrapper (runs once, honours reduced motion via MotionConfig). */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={delay}
      {...rest}
    >
      {children}
    </Component>
  );
}
