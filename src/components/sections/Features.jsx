import { motion } from "framer-motion";

import smartImg from "../../assets/images/smartImg.webp";
import classicImg from "../../assets/images/classicImg.webp";
import fashionImg from "../../assets/images/fashionImg.webp";


const features = [
  {
    title: "Smart Watches",
    image: smartImg,
    description: "Modern smartwatches with health tracking and notifications."
  },
  {
    title: "Classic Watches",
    image: classicImg,
    description: "Timeless designs crafted for elegance and durability."
  },
  {
    title: "Fashion Watches",
    image: fashionImg,
    description: "Trendy watches designed to match your lifestyle."
  }
];



function Features() {
   
  return (
    
        <section className="py-20 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-14"
        >
        Our Watch Collections
       </motion.h2>



        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-slate-900 rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>

 


    
    
  );
}

export default Features;
