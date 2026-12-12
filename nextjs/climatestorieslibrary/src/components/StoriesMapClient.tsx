"use client";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css'
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css'
import 'leaflet/dist/leaflet.css'

import L from "leaflet";

import Link from "next/link";
import { generateSlug, type Story } from "@/utils/useSupabase";
import { useEffect, useId, useMemo, useRef, useState } from "react";

const createClusterCustomIcon = function (cluster:any) {
  return new L.DivIcon({
    html: `<div class="custom-cluster-icon">${cluster.getChildCount()}</div>`,
    className: 'marker-cluster-custom',
    iconSize: L.point(40, 40, true),
  });
};

// When need to self-serve!!!:
//https://switch2osm.org/serving-tiles/
//https://www.maptiler.com/
//https://www.mapbox.com/


// Default marker icon fix for leaflet in React
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
}

function ScrollZoom() {
  const map = useMap()
  const hint = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const container = map.getContainer()
    container.setAttribute('aria-label', 'Story map')
    container.setAttribute('aria-describedby', hint)

    const observer = new ResizeObserver(() => map.invalidateSize({ animate: false, debounceMoveend: true }))
    observer.observe(container)
    if (toggle.current) L.DomEvent.disableClickPropagation(toggle.current)

    function enable() {
      map.scrollWheelZoom.enable()
      setActive(true)
    }

    function disable() {
      map.scrollWheelZoom.disable()
      setActive(false)
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') disable()
      if (event.target === container && event.key === 'Enter') enable()
    }

    function handleLeave(event: PointerEvent) {
      if (event.pointerType === 'mouse') disable()
    }

    function handleBlur(event: FocusEvent) {
      if (!container.contains(event.relatedTarget as Node | null)) disable()
    }

    map.on('click', enable)
    container.addEventListener('keydown', handleKey)
    container.addEventListener('focusout', handleBlur)
    container.addEventListener('pointerleave', handleLeave)
    return () => {
      observer.disconnect()
      map.off('click', enable)
      container.removeEventListener('keydown', handleKey)
      container.removeEventListener('focusout', handleBlur)
      container.removeEventListener('pointerleave', handleLeave)
      container.removeAttribute('aria-label')
      container.removeAttribute('aria-describedby')
    }
  }, [map, hint])

  useEffect(() => {
    if (!active || !window.matchMedia('(max-width: 767px)').matches) return
    map.getContainer().scrollIntoView({ block: 'start' })
  }, [active, map])

  return (
    <>
      <span id={hint} className="sr-only">
        Click the map or press Enter to expand and enable scroll zoom. Press Escape to collapse.
      </span>
      <button ref={toggle} type="button" aria-expanded={active}
        className="absolute top-3 right-3 z-[800] min-h-11 rounded-lg bg-white px-3 text-sm font-semibold text-[var(--lightgreen)] shadow-sm"
        onClick={() => {
          if (active) map.scrollWheelZoom.disable()
          else map.scrollWheelZoom.enable()
          setActive(!active)
          map.getContainer().focus({ preventScroll: true })
        }}>
        {active ? 'Collapse map' : 'Expand map'}
      </button>
    </>
  )
}

function approximate(value: number) {
  return value + Math.random() - 0.5
}

export default function StoriesMapClient({ stories }: { stories: Story[] }) {
  const markers = useMemo(() => stories.flatMap(story => {
    const latitude = Number(story.latitude)
    const longitude = Number(story.longitude)
    if (!String(story.latitude ?? '').trim() || !String(story.longitude ?? '').trim() ||
        !(Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180)) return []

    return [{
      id: story.id,
      title: story.title,
      slug: '/stories/' + generateSlug(story.title),
      coords: [approximate(latitude), approximate(longitude)] as [number, number]
    }]
  }), [stories])

  const center: [number, number] = [20, 0];
  return (
        <MapContainer center={center} zoom={2} className="size-full" scrollWheelZoom={false}>
          <ScrollZoom />
          <TileLayer
            attribution='&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg"
          />
        <MarkerClusterGroup chunkedLoading maxClusterRadius={40} iconCreateFunction={createClusterCustomIcon}>
          {markers.map((marker) => (
            <Marker key={marker.id} position={marker.coords} alt={marker.title}>
              <Popup maxWidth={200}>
                <Link href={marker.slug} className="text-green-700 font-semibold underline hover:opacity-80">
                  {marker.title}
                </Link>
              </Popup>
            </Marker>
          ))}
          </MarkerClusterGroup>
        </MapContainer>
  )
}
