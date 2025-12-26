import { motion } from "framer-motion";
import heroImg from "../../assets/images/product-hero.webp";

function Hero() {
  return (
    
    <section
      className="relative min-h-screen flex items-center"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient overlay (LEFT side only) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Watches That Define <br />
              <span className="text-cyan-400">Your Style & Time</span>
            </h1>

            <p className="text-gray-300 text-lg mb-10">
              Discover smart, classic, and fashion watches designed <br />
              — to match every moment of your life.
            </p>

            <div className="flex gap-4">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-8 py-3 rounded-full font-medium transition">
                Shop Collection
              </button>
              <button className="border border-white/60 hover:border-white px-8 py-3 rounded-full transition">
                Explore Watches
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    
  );
}

export default Hero;
