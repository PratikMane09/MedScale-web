import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/data/home.data";

export default function StatsBar() {
  return (
    <section id="stats" className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-3xl mb-2">{stat.icon}</span>
              <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                <AnimatedCounter target={stat.value} />
              </div>
              <div className="text-sm text-primary-100 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
