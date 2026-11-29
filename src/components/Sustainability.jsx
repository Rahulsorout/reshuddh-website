import { motion } from "framer-motion";
import { Leaf, Recycle, Zap, Globe, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    icon: Recycle,
    title: "Responsible Recovery",
    description: "Identifying opportunities to recover value from end-of-life lithium-ion batteries."
  },
  {
    icon: Zap,
    title: "Second-Life Potential",
    description: "Assessing suitable batteries for refurbishment and potential reuse."
  },
  {
    icon: Leaf,
    title: "Circular Energy",
    description: "Connecting battery suppliers with refurbishment and recycling channels."
  },
  {
    icon: Globe,
    title: "Sustainable Partnerships",
    description: "Building relationships across the battery recovery and recycling ecosystem."
  }
];

export default function Sustainability() {
  return (
    <section className="bg-[#F1F6F0] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-green-700 font-bold tracking-[3px] text-sm">
              OUR COMMITMENT
            </span>

            <h2 className="text-4xl md:text-6xl font-black text-[#073B2A] mt-6 leading-tight">
              Sustainability
              <br />
              Is Not an Option.
              <br />
              <span className="text-green-500">It's Our Direction.</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mt-7">
              Every battery has a lifecycle. At ReShuddh, we believe
              that end-of-life batteries deserve responsible
              assessment and appropriate recovery pathways.
            </p>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-[#073B2A] text-white px-7 py-4 rounded-full font-bold hover:bg-green-700 transition"
              >
                Work With Us
                <ArrowUpRight size={20} />
              </a>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">

            {pillars.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                  className="bg-white rounded-3xl p-7 border border-green-900/10 shadow-sm hover:shadow-xl transition"
                >
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                    <Icon size={28} className="text-green-700" />
                  </div>

                  <h3 className="text-xl font-bold text-[#073B2A] mt-7">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mt-4">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </div>

        <div className="mt-24 bg-[#073B2A] rounded-[35px] p-10 md:p-16 text-center relative overflow-hidden">

          <div className="absolute w-96 h-96 bg-green-400/10 rounded-full blur-[100px] -top-40 left-1/3" />

          <div className="relative">
            <Leaf size={45} className="text-lime-400 mx-auto mb-7" />

            <h3 className="text-3xl md:text-5xl text-white font-black">
              Reimagining the
              <span className="text-lime-400"> Energy Lifecycle.</span>
            </h3>

            <p className="text-green-100 mt-6 max-w-2xl mx-auto leading-relaxed">
              Recovering value. Exploring second-life applications.
              Supporting responsible recycling.
            </p>

            <p className="text-lime-400 font-bold tracking-[4px] mt-9">
              REUSE. RENEW. REPOWER.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}