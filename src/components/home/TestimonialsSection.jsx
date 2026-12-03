import React from "react";
import { Star, Quote } from "lucide-react";

const PATIENT_STORIES = [
  {
    id: 1,
    name: "Sarah Mitchell",
    country: "United States",
    treatment: "Cardiac Bypass (CABG)",
    hospital: "Medanta – The Medicity",
    savings: "74% saved",
    rating: 5,
    quote:
      "MedScale coordinated everything from my hospital invitation letter to post-op physiotherapy. My cardiac surgeon explained every step clearly and my total expense was 74% lower than my US quote.",
  },
  {
    id: 2,
    name: "James Okonkwo",
    country: "United Kingdom",
    treatment: "Robotic Knee Replacement",
    hospital: "Apollo Hospitals, Chennai",
    savings: "68% saved",
    rating: 5,
    quote:
      "Waiting over 14 months for knee surgery was unbearable. Within two weeks of sending my X-rays, I was walking after robotic surgery at Apollo with zero hidden charges.",
  },
  {
    id: 3,
    name: "Maria Santos",
    country: "Brazil",
    treatment: "Fertility & IVF Cycle",
    hospital: "Fortis Memorial, Gurugram",
    savings: "60% saved",
    rating: 5,
    quote:
      "After three unsuccessful cycles at home, our coordinator matched us with a senior reproductive specialist. Every appointment and scan was arranged smoothly from day one.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-28 py-16 bg-primary-50/50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 mb-1.5">
            Patient Experiences
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Trusted by International Patients & Families
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-1.5">
            Verified outcomes from patients who traveled for specialized surgery and recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATIENT_STORIES.map((story) => (
            <article
              key={story.id}
              className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: story.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-success-text bg-success-bg px-2.5 py-0.5 rounded-md tabular-nums">
                    {story.savings}
                  </span>
                </div>

                <Quote className="w-5 h-5 text-primary-300 mb-2" />
                <p className="text-[15px] text-gray-700 leading-relaxed font-normal">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-gray-100">
                <p className="text-sm font-semibold text-gray-900">{story.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {story.country} · {story.treatment}
                </p>
                <p className="text-xs font-medium text-primary-700 mt-0.5">{story.hospital}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
