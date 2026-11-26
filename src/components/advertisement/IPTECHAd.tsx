import { ArrowUpRight, Cpu, Sparkles } from "lucide-react";

export default function IPTECHAd() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#071426] via-[#102342] to-[#071426] shadow-lg">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          {/* Left content */}
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
              <Cpu size={22} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-black tracking-[0.18em] text-white">
                  IPTECH
                </h2>

                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[9px] font-bold tracking-widest text-cyan-300">
                  <Sparkles size={10} />
                  SPONSORED
                </span>
              </div>

              <p className="mt-1 text-sm font-bold text-white">
                Build Your{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Digital Future.
                </span>
              </p>

              <p className="mt-1 max-w-xl text-xs leading-6 text-slate-300">
                Turn your ideas into powerful digital experiences with
                IPTECH, owned by Prince Programmer.
              </p>
            </div>
          </div>

          {/* Button */}
          <a
            href="https://iptech-1.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
          >
            Visit IPTECH
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}