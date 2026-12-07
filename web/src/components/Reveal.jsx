import { motion } from 'framer-motion';
// Лёгкое появление: только opacity + transform, один раз
export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as];
  return <M className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .45, delay, ease: 'easeOut' }}>{children}</M>;
}
