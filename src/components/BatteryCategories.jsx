import { motion } from "framer-motion";
import {
  Bike,
  CarFront,
  BatteryCharging,
  Sun,
  Zap,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    icon: Bike,
    title: "Electric Scooter",
    description: "Lithium-ion battery packs used in electric scooters and two-wheelers.",
    label: "EV BATTERIES",
  },
  {
    icon: Zap,
    title: "Electric Bikes",
    description: "Battery packs from electric bicycles and personal mobility devices.",
    label: "E-MOBILITY",
  },
  {
    icon: CarFront,
    title: "Electric Vehicles",
    description: "Battery packs from electric cars and other electric vehicles.",
    label: "EV BATTERIES",
  },
  {
    icon: BatteryCharging,
    title: "Inverter Batteries",
    description: "Compatible lithium-ion energy storage batteries used in inverter systems.",
    label: "ENERGY STORAGE",
  },
  {
    icon: Sun,
    title: "Solar Storage",
    description: "Lithium-ion battery systems used for solar energy storage applications.",
    label: "RENEWABLE ENERGY",
  },
  {
    icon: BatteryCharging,
    title: "Other Li-ion Batteries",
    description: "Other lithium-ion battery packs and assemblies suitable for assessment.",
    label: "CUSTOM REQUIREMENTS",
  },
];

export default function BatteryCategories() {
  return (
    <section id="batteries" className="bg-[#F1F6F0] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="max-w-3xl mb-16">
          <span className="text-green-700 font-bold text-sm tracking-[3px]">
            WHAT WE COLLECT
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-[#073B2A] mt-5">
            Every Battery.
            <br />
            <span className="text-green-500">A New Possibility.</span>
          </h2>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            We are building a sourcing network for lithium-ion
            batteries across electric mobility and energy storage
            applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-3xl p-8 border border-green-900/10 hover:border-green-400 hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-center">
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-[#073B2A] transition">
                    <Icon
                      size={30}
                      className="text-green-700 group-hover:text-lime-400 transition"
                    />
                  </div>

                  <ArrowUpRight
                    size={23}
                    className="text-gray-300 group-hover:text-green-600 transition"
                  />
                </div>

                <span className="inline-block mt-8 text-xs font-bold tracking-widest text-green-600">
                  {item.label}
                </span>

                <h3 className="text-2xl font-bold text-[#073B2A] mt-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-relaxed mt-4">
                  {item.description}
                </p>

                <div className="mt-7 pt-5 border-t border-gray-100">
                  <a
                    href="#contact"
                    className="text-green-700 font-bold text-sm flex items-center gap-2"
                  >
                    Make an enquiry
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </motion.div>
            );
          })}

        </div>

        <p className="text-gray-500 text-sm mt-8">
          Battery acceptance is subject to chemistry verification,
          condition assessment and applicable safety requirements.
        </p>

      </div>
    </section>
  );
}