import { motion } from "framer-motion";
import { ArrowUpRight, Recycle, Zap, BatteryCharging } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#073B2A] flex items-center"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-green-400 blur-[150px] -top-40 -right-40" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-lime-400 blur-[150px] bottom-0 left-0" />
      </div>

      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-400/30 bg-green-400/10 text-lime-300 text-xs font-semibold tracking-wider mb-8">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            POWERING A SUSTAINABLE FUTURE
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.08] tracking-tight">
            Give Batteries
            <br />
            A Second
            <br />
            <span className="text-lime-400">Life.</span>
          </h1>

          <p className="text-gray-300 text-lg mt-7 leading-relaxed max-w-xl">
            Transforming end-of-life lithium-ion batteries into new
            possibilities through responsible procurement,
            refurbishment and recycling partnerships.
          </p>

          <p className="text-lime-300 font-semibold tracking-wide mt-5">
            Reimbursing Your Power.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#solutions"
              className="flex items-center gap-3 bg-lime-400 text-[#073B2A] px-7 py-4 rounded-full font-bold hover:bg-lime-300 transition"
            >
              Explore Solutions
              <ArrowUpRight size={20} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 border border-white/30 text-white px-7 py-4 rounded-full font-semibold hover:bg-white/10 transition"
            >
              Partner With Us
            </a>
          </div>

          <div className="flex gap-10 mt-14 pt-8 border-t border-white/15">
            <div>
              <h3 className="text-2xl font-bold text-white">01</h3>
              <p className="text-gray-400 text-sm mt-1">Recover</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">02</h3>
              <p className="text-gray-400 text-sm mt-1">Refurbish</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">03</h3>
              <p className="text-gray-400 text-sm mt-1">Recycle</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[400px] h-[400px] rounded-full border border-green-400/20" />
          <div className="absolute w-[320px] h-[320px] rounded-full border border-green-400/20" />

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative w-72 h-80 rounded-[45px] border border-green-300/30 bg-gradient-to-br from-green-400/20 to-green-900/40 backdrop-blur-xl shadow-[0_0_100px_rgba(74,222,128,0.15)] flex flex-col items-center justify-center"
          >
            <div className="absolute top-[-12px] w-16 h-4 bg-green-400/60 rounded-t-lg" />

            <BatteryCharging
              size={130}
              strokeWidth={1}
              className="text-lime-400"
            />

            <div className="text-white text-2xl font-bold mt-5">
              POWER REBORN
            </div>

            <p className="text-green-200 text-xs tracking-[4px] mt-3">
              REUSE. RENEW. REPOWER.
            </p>

            <div className="flex gap-2 mt-7">
              {[1, 2, 3, 4, 5].map((item) => (
                <motion.div
                  key={item}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: item * 0.2,
                  }}
                  className="w-5 h-1.5 rounded-full bg-lime-400"
                />
              ))}
            </div>
          </motion.div>

          <div className="absolute top-12 right-0 md:right-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <Recycle className="text-lime-400 mb-2" size={25} />
            <p className="text-white text-sm font-semibold">
              Circular Energy
            </p>
            <p className="text-green-200 text-xs">A smarter second life</p>
          </div>

          <div className="absolute bottom-10 left-0 md:left-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <Zap className="text-lime-400 mb-2" size={25} />
            <p className="text-white text-sm font-semibold">
              Renewing Power
            </p>
            <p className="text-green-200 text-xs">One battery at a time</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}