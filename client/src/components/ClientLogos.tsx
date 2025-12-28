import { motion } from "framer-motion";

const clients = [
  { name: "Lumina Fashion", logo: "LUMINA" },
  { name: "Quantum X", logo: "QUANTUM X" },
  { name: "Solstice Lifestyle", logo: "SOLSTICE" },
  { name: "TechVision", logo: "TECHVISION" },
  { name: "Bloom Cosmetics", logo: "BLOOM" },
  { name: "Apex Studios", logo: "APEX" },
];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-[#FAFAFA] border-y border-gray-200">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-wider text-gray-500 font-medium">
            Trusted by Industry Leaders
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-400 hover:text-[#9B87B5] transition-colors duration-300 cursor-default">
                  {client.logo}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
