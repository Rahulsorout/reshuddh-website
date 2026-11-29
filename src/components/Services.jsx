import { motion } from "framer-motion";
import {
  BatteryCharging,
  Recycle,
  Truck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Battery Procurement",
    subtitle: "We Source. We Recover.",
    description:
      "We purchase end-of-life, damaged and scrap lithium-ion batteries from individuals, dealers and businesses.",
    icon: BatteryCharging,
    features: [
      "EV battery collection",
      "Electric scooter & bike batteries",
      "Inverter & solar storage batteries",
      "Bulk scrap battery procurement",
    ],
    tag: "SOURCE & COLLECT",
  },
  {
    number: "02",
    title: "Battery Refurbishment",
    subtitle: "Restore. Repurpose. Reuse.",
    description:
      "Suitable battery packs are assessed for potential refurbishment through inspection, testing and appropriate repair processes.",
    icon: BatteryCharging,
    features: [
      "Battery pack inspection",
      "Cell testing and sorting",
      "Suitable cell replacement",
      "Refurbished battery supply",
    ],
    tag: "RENEW & REPURPOSE",
  },
  {
    number: "03",
    title: "Recycling & Material Supply",
    subtitle: "Responsible Material Recovery.",
    description:
      "We connect scrap battery inventory with recycling facilities through a developing collection and material supply network.",
    icon: Recycle,
    features: [
      "Bulk scrap battery aggregation",
      "Dealer and supplier network",
      "Recycling facility coordination",
      "Material supply partnerships",
    ],
    tag: "RECOVER & RECYCLE",
  },
];

export default function Services() {
  return (
    <section
      id="solutions"
      className="bg-white py-28 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >

          <span className="text-green-600 font-bold text-sm tracking-[3px] uppercase">
            What We Do
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-[#073B2A] mt-5 leading-tight">
            Powering the
            <br />
            <span className="text-green-500">Circular Economy.</span>
          </h2>

          <p className="text-gray-500 text-lg leading-relaxed mt-6">
            From sourcing used batteries to identifying refurbishment
            opportunities and connecting recyclable materials with
            recycling facilities, we are developing an integrated
            battery recovery ecosystem.
          </p>

        </motion.div>

        {/* Service Cards */}

        <div className="grid lg:grid-cols-3 gap-7">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -10 }}
                className="group relative bg-[#F8FAF7] rounded-[30px] p-8 border border-green-900/10 hover:border-green-400 hover:shadow-2xl transition-all duration-300"
              >

                <div className="flex justify-between items-center">

                  <span className="text-5xl font-black text-green-100 group-hover:text-green-200 transition">
                    {service.number}
                  </span>

                  <div className="w-14 h-14 rounded-2xl bg-[#073B2A] flex items-center justify-center group-hover:bg-green-600 transition">
                    <Icon size={27} className="text-lime-400" />
                  </div>

                </div>

                <div className="mt-9">

                  <span className="text-green-600 text-xs font-bold tracking-widest">
                    {service.tag}
                  </span>

                  <h3 className="text-2xl font-black text-[#073B2A] mt-3">
                    {service.title}
                  </h3>

                  <p className="text-green-700 font-semibold text-sm mt-2">
                    {service.subtitle}
                  </p>

                  <p className="text-gray-500 leading-relaxed mt-5 min-h-[90px]">
                    {service.description}
                  </p>

                </div>

                <div className="border-t border-green-900/10 mt-7 pt-6 space-y-4">

                  {service.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-green-600 shrink-0"
                      />

                      {feature}
                    </div>

                  ))}

                </div>

                <a
                  href="#contact"
                  className="mt-9 flex items-center justify-between bg-[#073B2A] text-white px-6 py-4 rounded-xl font-semibold group-hover:bg-green-600 transition"
                >

                  Enquire Now

                  <ArrowUpRight size={20} />

                </a>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-16 rounded-[30px] bg-[#073B2A] p-9 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">

          <div className="absolute w-72 h-72 bg-green-400/10 rounded-full blur-[100px] right-0 top-0" />

          <div className="relative">

            <div className="flex items-center gap-3 text-lime-400 mb-4">
              <Truck size={23} />

              <span className="text-xs font-bold tracking-[3px]">
                BUILDING OUR NETWORK
              </span>
            </div>

            <h3 className="text-white text-3xl md:text-4xl font-black">
              Let's Build a
              <span className="text-lime-400"> Greener Supply Chain.</span>
            </h3>

            <p className="text-green-100 mt-4 max-w-2xl">
              Are you a battery dealer, scrap supplier or recycling
              industry partner? Let's explore opportunities to work
              together.
            </p>

          </div>

          <a
            href="#contact"
            className="relative shrink-0 bg-lime-400 text-[#073B2A] px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-lime-300 transition"
          >
            Become a Partner

            <ArrowUpRight size={20} />

          </a>

        </div>

      </div>

    </section>
  );
}