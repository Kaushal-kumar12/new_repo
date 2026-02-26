import { motion } from 'framer-motion';

export function HeroBanner({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-3xl overflow-hidden h-72 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-amber-900/30" />
      <div className="relative z-10 h-full p-8 flex flex-col justify-end text-white">
        <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
        <p className="mt-2 text-amber-100">{subtitle}</p>
      </div>
    </motion.div>
  );
}
