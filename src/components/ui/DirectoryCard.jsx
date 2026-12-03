"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Eye, MessageSquare, ShieldCheck } from "lucide-react";
import { useConsultation } from "@/components/patient/ConsultationProvider";

export default function DirectoryCard({
  image,
  initials,
  gradient,
  tag,
  title,
  subtitle,
  description,
  badges = [],
  rating,
  reviews,
  priceLabel = "Starts at",
  priceValue = "On Request",
  primaryActionLabel = "Get Quote",
  secondaryActionLabel = "View Details",
  profileHref = null,
  consultationContext = {},
}) {
  const { openConsultation } = useConsultation();

  return (
    <article className="bg-white rounded-xl border border-gray-200 hover:border-primary-300 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col md:flex-row w-full">
      {/* Left: Photo or Avatar */}
      <div className="relative w-full md:w-60 h-52 md:h-auto shrink-0 bg-gray-100 border-b md:border-b-0 md:border-r border-gray-200 flex items-center justify-center">
        {tag && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 bg-white/95 text-primary-800 text-xs font-semibold px-2.5 py-1 rounded-md border border-gray-200 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-primary-700" />
            {tag}
          </span>
        )}

        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 240px"
            className="object-cover"
          />
        ) : (
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-br ${
              gradient || "from-primary-600 to-primary-800"
            } flex items-center justify-center text-2xl font-bold text-white shadow-sm`}
          >
            {initials}
          </div>
        )}
      </div>

      {/* Right: Structured Metadata + Action Footer */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start gap-4">
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                {profileHref ? (
                  <Link href={profileHref} className="hover:text-primary-700 transition-colors">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h2>
              {subtitle && (
                <p className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600 font-medium mt-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="truncate">{subtitle}</span>
                </p>
              )}
            </div>

            {rating && (
              <div className="flex flex-col items-end shrink-0">
                <span className="inline-flex items-center gap-1 bg-success-bg text-success-text border border-emerald-200 px-2.5 py-1 rounded-md text-xs font-bold tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {rating}
                </span>
                {reviews && (
                  <span className="text-xs text-gray-500 mt-1 tabular-nums">
                    {reviews} reviews
                  </span>
                )}
              </div>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-600 mt-3 leading-relaxed line-clamp-2">
              {description}
            </p>
          )}

          {badges.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {badges.map((b) => (
                <span
                  key={b}
                  className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-md"
                >
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs text-gray-500 font-medium">{priceLabel}</p>
            <p className="text-base font-bold text-gray-900 tabular-nums">{priceValue}</p>
          </div>

          <div className="flex items-center gap-2.5">
            {profileHref ? (
              <Link
                href={profileHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:border-gray-400 text-gray-800 text-xs font-semibold transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-gray-500" />
                {secondaryActionLabel}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() =>
                  openConsultation({
                    subject: `${secondaryActionLabel}: ${title}`,
                    ...consultationContext,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:border-gray-400 text-gray-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-gray-500" />
                {secondaryActionLabel}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                openConsultation({
                  subject: `${primaryActionLabel}: ${title}`,
                  ...consultationContext,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {primaryActionLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
