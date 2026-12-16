'use client'

import StoriesMap from "@/components/StoriesMap"
import { useState, useEffect } from "react";
import StoryCard from "@/components/StoryCard";
import FilterGroup from "@/components/TagFilterer";
import {
  fetchStories,
  fetchTags,
  fetchContinents,
  fetchCountries,
  Story,
  Tag,
} from "@/utils/useSupabase";


export default function Home() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedContinents, setSelectedContinents] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [allStories, setAllStories] = useState<Story[]>([]); // Store all stories for client-side filtering
  const [tags, setTags] = useState<Tag[]>([]);
  const [continents, setContinents] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [expandedFilter, setExpandedFilter] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [limit, setLimit] = useState(12)

  // Load all filter options on component mount
  useEffect(() => {
    const loadFilterOptions = async () => {

      try {
        const [fetchedTags, fetchedContinents, fetchedCountries] = await Promise.all([
          fetchTags(),
          fetchContinents(),
          fetchCountries()
        ]);

        setTags(fetchedTags);
        setContinents(fetchedContinents);
        setCountries(fetchedCountries);
      } catch (error) {
        console.error('Error loading filter options:', error);
      }
    };

    loadFilterOptions();
  }, []);

  // Load stories on component mount
  useEffect(() => {
    const loadStories = async () => {
      setLoading(true);
      try {
        const fetchedStories = await fetchStories();
        setAllStories(fetchedStories); // Store all stories
        setStories(fetchedStories); // Initialize displayed stories
      } catch (error) {
        console.error('Error loading stories:', error);
        setAllStories([]);
        setStories([]);
      } finally {
        setLoading(false);
      }
    };

    loadStories();
  }, []);

  // Client-side filtering function
  const filterStoriesClientSide = (stories: Story[], tags: string[], continents: string[], countries: string[]) => {
    return stories.filter(story => {
      // Check tags filter
      if (tags.length > 0) {
        const storyTags = story.tags?.map(tag => tag.name) || [];
        const hasMatchingTag = tags.some(tag => storyTags.includes(tag));
        if (!hasMatchingTag) return false;
      }

      // Check continents filter
      if (continents.length > 0) {
        if (!story.continent || !continents.includes(story.continent)) return false;
      }

      // Check countries filter
      if (countries.length > 0) {
        if (!story.country || !countries.includes(story.country)) return false;
      }

      return true;
    });
  };

  // Filter stories client-side when any filter changes
  useEffect(() => {
    setLimit(12)
    const hasFilters = selectedTags.length > 0 || selectedContinents.length > 0 || selectedCountries.length > 0;

    if (!hasFilters) {
      setStories(allStories);
    } else {
      const filteredStories = filterStoriesClientSide(allStories, selectedTags, selectedContinents, selectedCountries);
      setStories(filteredStories);
    }
  }, [selectedTags, selectedContinents, selectedCountries, allStories]);

  const handleTagClick = (tagName: string) => {
    setSelectedTags(prev =>
      prev.includes(tagName)
        ? prev.filter(tag => tag !== tagName)
        : [...prev, tagName]
    );
  };

  const handleContinentClick = (continentName: string) => {
    setSelectedContinents(prev =>
      prev.includes(continentName)
        ? prev.filter(continent => continent !== continentName)
        : [...prev, continentName]
    );
  };

  const handleCountryClick = (countryName: string) => {
    setSelectedCountries(prev =>
      prev.includes(countryName)
        ? prev.filter(country => country !== countryName)
        : [...prev, countryName]
    );
  };

  // Get theme based on first selected filter
  const getTheme = () => {
    if (selectedTags.length > 0) return `theme-${selectedTags[0]}`;
    return '';
  };

  const toggleFilterExpansion = (filterType: string) => {
    setExpandedFilter(expandedFilter === filterType ? null : filterType);
  };

  const clearAllFilters = () => {
    setSelectedTags([]);
    setSelectedContinents([]);
    setSelectedCountries([]);
    setExpandedFilter(null)
  };

  const activeFilterCount = selectedTags.length + selectedContinents.length + selectedCountries.length;
  const hasActiveFilters = activeFilterCount > 0;

  const groups = [
    { label: 'Categories', options: tags.map(tag => tag.name), selected: selectedTags, toggle: handleTagClick },
    { label: 'Continents', options: continents, selected: selectedContinents, toggle: handleContinentClick },
    { label: 'Countries', options: countries, selected: selectedCountries, toggle: handleCountryClick }
  ]

  return (
    <div className={`min-h-fit bg-[color:var(--background)] transition-colors duration-300 ${getTheme()}`}>
      <div className="site-width page-spacing">
        <div className="surface text-center">
          <h1 className="page-title sr-only sm:not-sr-only">
            Explore the Climate Stories Library
          </h1>
          <p className="page-intro text-[color:var(--lightgreen)] opacity-90 max-w-[700px] mx-auto mb-3 md:mb-5">
            The Climate Stories Library provides a platform for individuals and grassroots groups to share their experiences of the climate and nature crisis, and other intersecting injustices.
          </p>


          <div className="grid gap-5 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
            <div className="md:col-start-2 md:row-start-1">
              <a href="#results" className="sr-only focus:not-sr-only">Skip map</a>
              <StoriesMap stories={stories} />
            </div>
            <aside aria-label="Story filters" className="text-left md:col-start-1 md:row-start-1 md:row-span-2">
              <div className="md:sticky md:top-24 md:max-h-[calc(100dvh-7rem)] md:overflow-auto p-1">
                <div className="hidden md:block">
                  {groups.map(group => (
                    <FilterGroup key={group.label} {...group} expanded={expandedFilter === group.label}
                      onExpand={() => toggleFilterExpansion(group.label)} />
                  ))}
                </div>
                <div className="border-y border-[var(--line)] md:hidden">
                  <button type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}
                    className="flex w-full items-center justify-between px-2 py-3 font-semibold hover:bg-[var(--tint)]">
                    Filters{activeFilterCount > 0 && ' (' + activeFilterCount + ')'}
                    <span aria-hidden="true">{filtersOpen ? '−' : '+'}</span>
                  </button>
                  {filtersOpen && (
                    <div className="pt-1">
                      {groups.map(group => (
                        <FilterGroup key={group.label} {...group} expanded={expandedFilter === group.label}
                          onExpand={() => toggleFilterExpansion(group.label)} />
                      ))}
                    </div>
                  )}
                </div>
                {hasActiveFilters && (
                  <div className="flex flex-wrap gap-2 mt-4 text-sm">
                    {groups.map(group => group.selected.map(name => (
                      <button key={group.label + name} onClick={() => group.toggle(name)}
                        aria-label={'Remove ' + name} className="rounded-lg bg-[var(--tint)] px-3 py-2">
                        {name} ×
                      </button>
                    )))}
                    <button onClick={clearAllFilters} className="p-2 underline">Clear All</button>
                  </div>
                )}
              </div>
            </aside>
            <div id="results" tabIndex={-1} className="md:col-start-2">
              <p role="status" className="text-left mb-3 font-semibold">
                {!loading && stories.length + (stories.length === 1 ? ' story' : ' stories')}
              </p>
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                  Array.from({ length: 3 }, (_, index) => (
                    <div key={index} className="rounded-xl bg-[var(--tint)] aspect-video animate-pulse" />
                  ))
                ) : stories.length ? (
                  stories.slice(0, limit).map((story, index) => (
                    <StoryCard key={story.id} story={story} priority={index === 0} />
                  ))
                ) : (
                  <p className="col-span-full py-10">No stories found. Please try adjusting your filters.</p>
                )}
              </div>
              {stories.length > limit && (
                <button className="primary-action mx-auto mt-6" onClick={() => setLimit(limit + 12)}>
                  Show more stories
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 md:mt-9">
            <div className="bg-[rgba(255,255,255,0.08)] rounded-xl border border-[rgba(140,198,63,0.2)] p-4 md:p-6 mb-4 md:mb-6 text-center">
              <h3 className="text-[color:var(--lightgreen)] text-lg md:text-xl font-bold mb-2">
                For Teachers
              </h3>
              <p className="text-[color:var(--lightgreen)] text-sm opacity-90 mb-4">
                Download free teaching resources to bring climate stories into your classroom.
              </p>
              <a
                href="/teaching"
                className="inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 md:py-4 px-6 md:px-9 rounded-lg no-underline font-semibold text-base md:text-lg transition-all duration-300 hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)]"
              >
                View Teaching Resources
              </a>
            </div>
            <a
              target="_blank"
              href="https://www.instagram.com/climatestorieslibrary"
              className="inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 md:py-4 px-6 md:px-9 rounded-lg no-underline font-semibold text-base md:text-lg transition-all duration-300 hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)]"
            >
              View Instagram Page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
