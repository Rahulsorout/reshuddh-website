import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Leaf,
  Zap,
  ArrowUpRight,
  Recycle,
  BatteryCharging,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="bg-[#F8FAF7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-green-700 font-bold text-sm tracking-[3px] uppercase">
            About ReShuddh
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-[#073B2A] mt-5 leading-tight">
            Giving Yesterday's
            <br />
            Batteries a
            <span className="text-green-500"> Tomorrow.</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mt-7">
            ReShuddh Enterprises is building a responsible lithium-ion
            battery recovery ecosystem. We focus on procuring end-of-life
            batteries, identifying refurbishment opportunities and
            connecting recyclable battery materials with appropriate
            recycling facilities.
          </p>
        </motion.div>

        {/* Main Content */}

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Visual */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[450px] rounded-[35px] bg-[#073B2A] overflow-hidden flex items-center justify-center"
          >

            <div className="absolute w-80 h-80 bg-green-400/20 blur-[100px] rounded-full" />

            <div className="relative text-center px-8">

              <div className="w-28 h-28 rounded-[30px] bg-lime-400/15 border border-lime-400/30 flex items-center justify-center mx-auto mb-8">
                <Recycle size={65} className="text-lime-400" />
              </div>

              <h3 className="text-white text-3xl md:text-4xl font-black">
                A Second Life.
              </h3>

              <h3 className="text-lime-400 text-3xl md:text-4xl font-black mt-2">
                A Better Future.
              </h3>

              <p className="text-green-100 mt-6 max-w-sm mx-auto leading-relaxed">
                Recovering value from used batteries and creating
                opportunities for a more circular energy ecosystem.
              </p>

              <div className="flex justify-center gap-3 mt-10">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="w-12 h-1.5 rounded-full bg-lime-400"
                  />
                ))}
              </div>

            </div>

            <div className="absolute top-8 left-8 text-lime-400/40">
              <Zap size={55} />
            </div>

            <div className="absolute bottom-8 right-8 text-lime-400/40">
              <Leaf size={55} />
            </div>

          </motion.div>

          {/* Right Content */}

          <div className="space-y-6">

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white p-8 rounded-3xl border border-green-900/10 shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                <Target size={28} className="text-green-700" />
              </div>

              <h3 className="text-2xl font-bold text-[#073B2A]">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-relaxed mt-4">
                To establish an efficient battery recovery and supply
                chain by connecting battery owners, dealers,
                refurbishment operations and recycling facilities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-3xl border border-green-900/10 shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-lime-100 flex items-center justify-center mb-6">
                <Eye size={28} className="text-green-700" />
              </div>

              <h3 className="text-2xl font-bold text-[#073B2A]">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-relaxed mt-4">
                To become a trusted name in lithium-ion battery
                recovery, refurbishment and responsible material
                recycling through a growing network of partners.
              </p>
            </motion.div>

          </div>

        </div>

        {/* Founders */}

        <div className="mt-28">

          <div className="text-center mb-14">
            <span className="text-green-700 font-bold text-sm tracking-[3px] uppercase">
              The People Behind ReShuddh
            </span>

            <h3 className="text-4xl font-black text-[#073B2A] mt-4">
              Meet Our Founders
            </h3>

            <p className="text-gray-500 mt-4">
              Building a more responsible energy ecosystem together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            {["Pulkit Yadav", "Rahul Chaudhary"].map((name, index) => (

              <motion.div
                key={name}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-9 border border-green-900/10 text-center shadow-sm hover:shadow-xl transition"
              >

                <div className="w-24 h-24 rounded-full bg-[#073B2A] flex items-center justify-center mx-auto mb-6">
                  <span className="text-lime-400 text-3xl font-black">
                    {name.split(" ").map((word) => word[0]).join("")}
                  </span>
                </div>

                <h4 className="text-2xl font-bold text-[#073B2A]">
                  {name}
                </h4>

                <p className="text-green-600 font-semibold mt-2">
                  Co-Founder
                </p>

                <p className="text-gray-500 text-sm mt-4">
                  ReShuddh Enterprises
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}