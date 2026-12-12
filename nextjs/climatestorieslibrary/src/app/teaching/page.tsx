"use client";

import { useState, useEffect } from "react";
import {
  fetchTeachingResources,
  TeachingResource,
} from "@/utils/useSupabase";

export default function TeachingResources() {
  const [resources, setResources] = useState<TeachingResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const data = await fetchTeachingResources();
        setResources(data);
      } catch (error) {
        console.error("Error loading teaching resources:", error);
      } finally {
        setLoading(false);
      }
    };
    loadResources();
  }, []);

  const formatFileSize = (size: string | null) => {
    if (!size) return "";
    return size;
  };

  const getFileTypeLabel = (fileType: string) => {
    switch (fileType) {
      case "pdf":
        return "PDF";
      case "pptx":
        return "PowerPoint";
      default:
        return fileType.toUpperCase();
    }
  };

  return (
    <div className="min-h-fit bg-[color:var(--background)] transition-colors duration-300">
      <div className="site-width page-spacing">
        <div className="surface text-center mb-4 md:mb-8">
          <h1 className="text-[color:var(--lightgreen)] page-title font-bold">
            Teaching Resources
          </h1>
          <p className="text-[color:var(--lightgreen)] text-base md:text-lg leading-relaxed opacity-90 max-w-[700px] mx-auto mb-6 md:mb-10">
            Free downloadable resources for teachers to use in the classroom.
            Each resource is designed to help students explore climate stories and
            understand the social justice dimensions of the climate and nature
            crisis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {loading
              ? [...Array(3)].map((_, index) => (
                  <div
                    key={index}
                    className="bg-[rgba(255,255,255,0.08)] rounded-xl border border-[rgba(140,198,63,0.2)] overflow-hidden animate-pulse p-6"
                  >
                    <div className="h-5 bg-[rgba(140,198,63,0.3)] rounded mb-3 w-3/4" />
                    <div className="h-3 bg-[rgba(140,198,63,0.2)] rounded mb-2" />
                    <div className="h-3 bg-[rgba(140,198,63,0.2)] rounded mb-4 w-5/6" />
                    <div className="h-9 bg-[rgba(140,198,63,0.3)] rounded w-32" />
                  </div>
                ))
              : resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="rounded-xl border border-[var(--line)] p-4 sm:p-6 flex flex-col text-left"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h2 className="text-[color:var(--lightgreen)] text-lg font-semibold">
                        {resource.title}
                      </h2>
                      <span className="bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] text-xs font-bold px-2 py-1 rounded-md flex-shrink-0 ml-2">
                        {getFileTypeLabel(resource.file_type)}
                      </span>
                    </div>

                    {resource.category && (
                      <span className="text-[color:var(--lightgreen)] text-xs font-medium opacity-70 uppercase tracking-wide mb-2">
                        {resource.category}
                      </span>
                    )}

                    {resource.description && (
                      <p className="text-[color:var(--lightgreen)] text-base leading-relaxed mb-4 flex-1">
                        {resource.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 justify-between mt-auto pt-4 border-t border-[rgba(140,198,63,0.15)]">
                      <span className="text-[color:var(--lightgreen)] text-sm">
                        {formatFileSize(resource.file_size)}
                        {resource.download_count > 0 && (
                          <> · {resource.download_count} download{resource.download_count !== 1 ? 's' : ''}</>
                        )}
                      </span>
                      <a
                        aria-label={'Download ' + resource.title}
                        href={`/api/resources/download/${resource.id}`}
                        className="primary-action"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                ))}

            {!loading && resources.length === 0 && (
              <div className="col-span-full text-center py-10">
                <p className="text-[color:var(--lightgreen)] text-lg">
                  No teaching resources available yet. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
