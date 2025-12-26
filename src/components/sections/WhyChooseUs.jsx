import { motion } from "framer-motion";
import { FaWater, FaBatteryFull, FaShieldAlt, FaHeart } from "react-icons/fa";

const realFeatures = [
  {
    title: "Water Resistant",
    icon: <FaWater />,
    description: "Designed to withstand daily splashes and rainy days."
  },
  {
    title: "Long Battery Life",
    icon: <FaBatteryFull />,
    description: "Enjoy extended usage with powerful, efficient batteries."
  },
  {
    title: "Premium Build Quality",
    icon: <FaShieldAlt />,
    description: "Crafted with durable materials for long-lasting performance."
  },
  {
    title: "Health & Activity Tracking",
    icon: <FaHeart />,
    description: "Track fitness, heart rate, and daily activity with ease."
  }
];

function WhyChooseUs(){
    return(
           <section className="py-20 bg-black">
  <div className="max-w-6xl mx-auto px-6">

    {/* Section Title */}
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-3xl md:text-4xl font-bold text-white text-center mb-14"
    >
      Why Choose Our Watches
    </motion.h2>

    {/* Feature Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {realFeatures.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
          whileHover={{ y: -10 }}
          className="bg-slate-900 rounded-xl p-8 text-center shadow-lg"
        >
          <div className="text-cyan-400 text-4xl mb-4 flex justify-center">
            {item.icon}
          </div>

          <h3 className="text-lg font-semibold text-white mb-2">
            {item.title}
          </h3>

          <p className="text-gray-400 text-sm">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>

  </div>
</section>
    )
}

export default  WhyChooseUs;