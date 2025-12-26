import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="relative py-24 bg-gradient-to-r from-slate-950 via-slate-900 to-black overflow-hidden">
      
      {/* Glow effects */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-white mb-6"
        >
          Time to Upgrade Your Style
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 text-lg max-w-2xl mx-auto mb-10"
        >
          Explore smart, classic, and fashion watches crafted for performance,
          elegance, and everyday comfort.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-10 py-4 rounded-full font-semibold transition">
            Shop Now
          </button>
          <button className="border border-white/40 hover:border-white text-white px-10 py-4 rounded-full transition">
            View Collections
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default CTA;
