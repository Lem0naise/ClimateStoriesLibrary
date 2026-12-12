"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fetchOrganisations, Organisation } from "@/utils/useSupabase";

import Link from 'next/link';

export default function Connect() {
  const [organisations, setOrganisations] = useState<Organisation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrganisations().then((data) => {
      setOrganisations(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-fit bg-[color:var(--background)] transition-colors duration-300">
      <div className="site-width page-spacing">
        <div className="surface text-center mb-4 md:mb-8">
          <h1 className="text-[color:var(--lightgreen)] page-title font-bold">
            Connect with Climate Organisations
          </h1>
          <p className="text-[color:var(--lightgreen)] text-base md:text-lg leading-relaxed opacity-90 max-w-[700px] mx-auto mb-4 md:mb-8">
            Find and contact organisations working on climate, nature, and social
            justice.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {loading ? (
              <div className="col-span-full text-center text-[color:var(--lightgreen)] opacity-80">
                Loading organisations...
              </div>
            ) : organisations.length === 0 ? (
              <div className="col-span-full text-center text-[color:var(--lightgreen)] opacity-80">
                No organisations found.
              </div>
            ) : (
              organisations.map((org) => (
                <div
                  key={org.id}
                  className="bg-[rgba(255,255,255,0.08)] rounded-xl border border-[rgba(140,198,63,0.2)] overflow-hidden flex flex-col items-left p-6 text-left"
                >
                  <div className="w-full h-20 mb-8 flex items-center justify-center text-left">
                    {org.logo_url ? (
                      <Image
                        src={org.logo_url}
                        alt={`${org.name ?? "Organisation"} logo`}
                        width={80}
                        height={80}
                        className="object-contain rounded-full bg-white/80 p-2"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-3xl text-[color:var(--lightgreen)]">
                        {org.name?.[0] ?? "?"}
                      </div>
                    )}
                    <h2 className="text-[color:var(--lightgreen)] text-2xl font-semibold">
                    {org.name}
                  </h2>
                  </div>
                  
                  <p className="text-[color:var(--lightgreen)] text-sm opacity-90 mb-3 text-left">
                    {org.description}
                  </p>
                  {org.url && (
                    <a
                      href={
                        org.url.startsWith("http://") || org.url.startsWith("https://")
                            ? org.url
                            : `https://${org.url}`
                        }
                      target='_blank'
                      className="inline-block mb-2 text-[color:var(--lightgreen)] underline hover:opacity-80 transition-opacity text-base"
                    >
                      {org.url}
                    </a>
                  )}
                  {org.email && (
                    <p
                      className="inline-block mb-2 opacity-70 text-[color:var(--lightgreen)] transition-opacity text-base"
                    >
                      {org.email}{org.tel && (<>, {org.tel}</>)}
                    </p>
                  )}
                  {org.location && (
                    <p className="text-[color:var(--lightgreen)] text-left opacity-70 text-base mb-2">
                      {org.location}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
          <div className="mt-10 text-center">
            <p className="text-[color:var(--lightgreen)] text-base opacity-80 mb-2">
              Want your organisation listed here?
            </p>
            <Link
              href="mailto:juliet@climatestorieslibrary.com"
              className="inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 px-6 rounded-lg no-underline font-semibold text-base transition-all duration-300 hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)]"
            >
              📧 Contact Us to Add Your Org
            </Link>
          </div>

          <Link  
                href="../news" 
                className="mt-4 inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 md:py-4 px-6 md:px-9 rounded-lg no-underline font-semibold text-base md:text-lg transition-all duration-300 hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)] mb-4 md:mb-0"
              >
                View Recent News
            </Link>
        </div>
      </div>
    </div>
  );
}
