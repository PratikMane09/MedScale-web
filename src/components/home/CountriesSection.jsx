import { COUNTRIES } from "@/lib/data/home.data";

function SectionBadge({ children }) {
  return (
    <span className="inline-block bg-primary-50 border border-primary-100 text-primary-700 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
      {children}
    </span>
  );
}

export default function CountriesSection() {
  return (
    <section id="countries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>🌍 Destinations</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight font-heading">
            Global{" "}
            <span className="text-gradient-primary">Healthcare Hubs</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg font-medium leading-relaxed">
            Top medical tourism destinations — each offering world-class
            facilities with significant cost savings.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COUNTRIES.map((c) => {
            const bgFromClass = c.name === "Thailand" ? "from-primary-50" : c.bgFrom;
            const bgToClass = c.name === "Thailand" ? "to-primary-100/30" : c.bgTo;
            const borderClass = c.name === "Thailand" ? "border-primary-200" : c.border;
            const textLinkClass = c.name === "Thailand" ? "text-primary-600" : "text-primary-700";

            return (
              <div
                key={c.name}
                id={`country-${c.name.toLowerCase()}`}
                className={`bg-gradient-to-br ${bgFromClass} ${bgToClass} border ${borderClass} rounded-2xl p-5 text-center cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-300`}
              >
                <div className="text-4xl mb-3">{c.flag}</div>
                <h3 className="text-sm font-extrabold text-gray-900 mb-0.5">{c.name}</h3>
                <p className={`text-xs font-bold ${textLinkClass}`}>{c.hospitals}</p>
                <p className="text-xs text-gray-500 font-medium mb-2">hospitals</p>
                <span className="text-[10px] bg-white/80 text-gray-700 px-2 py-0.5 rounded-full font-bold border border-gray-200">
                  {c.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
