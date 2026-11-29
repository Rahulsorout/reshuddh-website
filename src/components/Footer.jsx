import {
  Zap,
  ArrowUpRight,
  MapPin,
  Recycle
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#052C20] text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">

          <div className="lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-lime-400 flex items-center justify-center">
                <Zap size={27} className="text-[#073B2A] fill-[#073B2A]" />
              </div>

              <div>
                <h2 className="text-3xl font-black">ReShuddh</h2>
                <p className="text-lime-400 text-[10px] tracking-[4px] font-bold">
                  ENTERPRISES
                </p>
              </div>

            </div>

            <p className="text-green-100/70 mt-7 max-w-md leading-relaxed">
              Building a responsible lithium-ion battery recovery
              ecosystem through procurement, refurbishment and
              recycling partnerships.
            </p>

            <p className="text-lime-400 font-bold mt-7">
              Reimbursing Your Power.
            </p>

          </div>

          <div>

            <h3 className="font-bold text-lg mb-7">Quick Links</h3>

            <div className="space-y-4 text-green-100/70 text-sm">

              {[
                ["Home", "#home"],
                ["About Us", "#about"],
                ["Solutions", "#solutions"],
                ["Battery Categories", "#batteries"],
                ["Our Process", "#process"],
                ["Contact", "#contact"]
              ].map(([name, link]) => (

                <a
                  key={name}
                  href={link}
                  className="block hover:text-lime-400 transition"
                >
                  {name}
                </a>

              ))}

            </div>

          </div>

          <div>

            <h3 className="font-bold text-lg mb-7">Our Business</h3>

            <div className="space-y-4 text-green-100/70 text-sm">

              <p>Battery Procurement</p>
              <p>Battery Refurbishment</p>
              <p>Recycling & Material Supply</p>

            </div>

            <div className="mt-9 flex gap-3 items-start text-sm text-green-100/70">
              <MapPin size={20} className="text-lime-400 shrink-0" />
              Kotputli, Rajasthan - 303108, India
            </div>

          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8 text-sm text-green-100/50">

          <p>
            © {new Date().getFullYear()} ReShuddh Enterprises. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Built for a circular energy future
            <Recycle size={16} className="text-lime-400" />
          </p>

        </div>

      </div>

    </footer>
  );
}