import { motion } from "framer-motion";
import {
  PackageSearch,
  ClipboardCheck,
  BatteryCharging,
  Recycle,
  ArrowDown,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Collection & Procurement",
    description:
      "We source end-of-life, damaged and scrap lithium-ion batteries from individuals, dealers and businesses.",
    icon: PackageSearch,
  },
  {
    number: "02",
    title: "Inspection & Assessment",
    description:
      "Collected batteries are identified, sorted and assessed to determine their condition and suitable next destination.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Refurbishment",
    description:
      "Suitable battery packs undergo testing and appropriate refurbishment for potential second-life applications.",
    icon: BatteryCharging,
  },
  {
    number: "04",
    title: "Recycling & Material Supply",
    description:
      "Batteries unsuitable for refurbishment are directed through appropriate channels to recycling facilities.",
    icon: Recycle,
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-[#073B2A] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="text-lime-400 font-bold tracking-[3px] text-sm">
            HOW WE WORK
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-white mt-5">
            From Scrap to
            <span className="text-lime-400"> Second Life.</span>
          </h2>

          <p className="text-green-100 mt-6 text-lg leading-relaxed">
            A structured approach to battery recovery, assessment,
            refurbishment and responsible recycling.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-lime-400/40 transition duration-300"
              >

                <div className="flex justify-between items-center">

                  <span className="text-5xl font-black text-green-800">
                    {step.number}
                  </span>

                  <div className="w-14 h-14 rounded-2xl bg-lime-400/10 flex items-center justify-center">
                    <Icon size={27} className="text-lime-400" />
                  </div>

                </div>

                <h3 className="text-xl font-bold text-white mt-10">
                  {step.title}
                </h3>

                <p className="text-green-100/70 leading-relaxed mt-5 text-sm">
                  {step.description}
                </p>

                <div className="mt-9 h-1 w-12 bg-lime-400 rounded-full" />

                {index !== 3 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 z-10 text-lime-400">
                    <ArrowDown size={20} className="-rotate-90" />
                  </div>
                )}

              </motion.div>
            );
          })}

        </div>

        <div className="mt-16 text-center">
          <p className="text-lime-400 font-semibold tracking-widest text-sm">
            REUSE. RENEW. REPOWER.
          </p>
          <p className="text-white text-2xl font-black mt-3">
            ReShuddh Enterprises
          </p>
        </div>

      </div>
    </section>
  );
}