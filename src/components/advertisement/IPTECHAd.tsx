
import {
  ArrowUpRight,
  Cpu,
  Sparkles,
  Globe,
  Code2,
  MonitorSmartphone,
} from "lucide-react";

export default function IPTECHAd() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#071426] via-[#102342] to-[#071426] shadow-2xl">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.4fr_0.6fr] lg:p-14">

          {/* Left content */}
          <div>
            {/* Brand */}
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                <Cpu size={27} />
              </div>

              <div>
                <h2 className="text-2xl font-black tracking-[0.18em] text-white">
                  IPTECH
                </h2>
                <p className="text-[10px] font-semibold tracking-widest text-blue-300">
                  TECHNOLOGY & DIGITAL SOLUTIONS
                </p>
              </div>

              <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-[10px] font-bold tracking-widest text-cyan-300">
                <Sparkles size={13} />
                SPONSORED
              </span>
            </div>

            {/* Heading */}
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
              Innovation starts here
            </p>

            <h3 className="mb-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build Your
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Digital Future.
              </span>
            </h3>

            <p className="mb-8 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              Turn your ideas into powerful digital experiences.
              Discover technology, creativity and innovative
              digital solutions with IPTECH. the Owner of IPTECH is Prince Programmer
            </p>

            {/* Button */}
            <a
              href="https://iptech-1.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/40"
            >
              Visit IPTECH
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <p className="mt-5 text-xs text-slate-500">
              Independent technology platform
            </p>
          </div>

          {/* Right visual */}
          <div className="relative hidden h-72 items-center justify-center lg:flex">
            <div className="absolute h-64 w-64 rounded-full border border-blue-400/20" />
            <div className="absolute h-52 w-52 rotate-45 rounded-[35%] border border-cyan-400/30" />
            <div className="absolute h-44 w-44 -rotate-45 rounded-[35%] border border-blue-400/30" />

            <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-cyan-300/30 bg-gradient-to-br from-blue-500/30 to-cyan-400/10 text-cyan-300 shadow-2xl shadow-blue-500/20 backdrop-blur-xl">
              <Cpu size={78} strokeWidth={1.2} />
            </div>

            <div className="absolute right-8 top-8 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-300 backdrop-blur-lg">
              <Code2 size={24} />
            </div>

            <div className="absolute bottom-8 left-8 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300 backdrop-blur-lg">
              <MonitorSmartphone size={24} />
            </div>

            <div className="absolute bottom-5 right-12 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
              <Globe size={21} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:px-10 lg:px-14">
          <p className="text-xs text-slate-400">
            Advertisement · IPTECH
          </p>
          <p className="text-xs font-semibold tracking-wider text-slate-500">
            FROM IDEAS TO DIGITAL SOLUTIONS
          </p>
        </div>
      </div>
    </section>
  );
}
