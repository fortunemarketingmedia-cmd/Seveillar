"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { geoCentroid, geoGraticule10, geoInterpolate, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";

const destinations = [
  {
    label: "USA", longitude: -74.5, latitude: 40.1, centerLongitude: -74.5,
    depot: "New Jersey", countries: ["United States (New Jersey)"], servedLabel: "Country / served location",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "North America", longitude: -79.4, latitude: 43.7, centerLongitude: -79.4,
    depot: "Canada", countries: ["Canada"], servedLabel: "Country served",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "Brazil", longitude: -47.9, latitude: -15.8, centerLongitude: -47.9,
    depot: "Brazil", countries: ["Brazil"], servedLabel: "Country served",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "Europe", longitude: 10, latitude: 50, centerLongitude: 10,
    depot: "Ireland & Spain",
    countries: ["Ireland", "Spain", "Austria", "Belgium", "Czech Republic", "Denmark", "France", "Germany", "Greece", "Hungary", "Italy", "Malta", "Netherlands", "Poland", "Romania"],
    servedLabel: "Countries served",
    services: "QP services, labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "Africa", longitude: 36.8, latitude: -1.3, centerLongitude: 36.8,
    depot: "Nairobi, Kenya · Ghana · South Africa",
    countries: ["Burkina Faso", "Gambia", "Ghana", "Kenya", "Mali", "Namibia", "Tanzania", "South Africa", "South Sudan", "Uganda"],
    servedLabel: "Countries served",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "Asia Pacific", longitude: 80, latitude: 7, centerLongitude: 80,
    depot: "India & Kelaniya",
    countries: ["Sri Lanka", "Philippines", "Malaysia", "Thailand", "Bangladesh", "Vietnam", "Armenia"],
    servedLabel: "Countries served",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
  {
    label: "Australia", longitude: 144.9, latitude: -37.8, centerLongitude: 144.9,
    depot: "Melbourne", countries: ["Australia"], servedLabel: "Country served",
    services: "Labelling, packaging, storage and distribution of IMPs",
  },
];
const hub = { longitude: 73.85, latitude: 18.52 }; // Pune, India

type Country = {
  name: string;
  type: "Polygon" | "MultiPolygon";
  coordinates: number[][][] | number[][][][];
};

type CountryMarker = {
  name: string;
  longitude: number;
  latitude: number;
  regionIndex: number;
};

const geoNames: Record<string, string> = {
  "Czech Republic": "Czechia",
  "Tanzania": "United Republic of Tanzania",
};

const markerPositions: Record<string, [number, number]> = {
  "United States (New Jersey)": [-74.5, 40.1],
  "Malta": [14.4, 35.9],
  "France": [2.2, 46.2],
  "Malaysia": [102.7, 3.1],
};

function isOnFront(longitude: number, latitude: number, centerLongitude: number) {
  const toRadians = Math.PI / 180;
  const phi = latitude * toRadians;
  const phi0 = 12 * toRadians;
  const lambda = (longitude - centerLongitude) * toRadians;
  return Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lambda) > 0.015;
}

/**
 * Orthographic globe using Natural Earth 1:110m public-domain country outlines.
 * White routes and served-country markers rotate with the map; selecting a region or country
 * holds its view briefly so the location can be read.
 */
export default function GlobeNetwork({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [activeRegion, setActiveRegion] = useState(3);
  const [focusedCountry, setFocusedCountry] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const globeRef = useRef<HTMLDivElement>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement>(null);
  const routeCanvasRef = useRef<HTMLCanvasElement>(null);
  const longitudeRef = useRef(42);
  const targetLongitudeRef = useRef<number | null>(null);
  const dashOffsetRef = useRef(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inView = useInView(globeRef, { amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const active = destinations[activeRegion];
  const label = tone === "dark" ? "#FAD1C3" : "#28151B";
  useEffect(() => {
    let mounted = true;
    fetch("/images/world-countries.geojson")
      .then((response) => {
        if (!response.ok) throw new Error("Country map unavailable");
        return response.json();
      })
      .then((data: Country[]) => { if (mounted) setCountries(data); })
      .catch(() => {});
    return () => { mounted = false; };
  }, []);
  useEffect(() => () => { if (resumeTimer.current) clearTimeout(resumeTimer.current); }, []);

  const markers = useMemo<CountryMarker[]>(() => destinations.flatMap((region, regionIndex) =>
    region.countries.map((name) => {
      const country = countries.find((item) => item.name === (geoNames[name] ?? name));
      const [longitude, latitude] = markerPositions[name] ?? (country
        ? geoCentroid({ type: country.type, coordinates: country.coordinates } as GeoPermissibleObjects)
        : [region.longitude, region.latitude]);
      return { name, longitude, latitude, regionIndex };
    })), [countries]);

  const selectRegion = (index: number) => {
    setActiveRegion(index);
    setFocusedCountry(null);
    targetLongitudeRef.current = destinations[index].centerLongitude;
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => { setPaused(false); setFocusedCountry(null); }, 9000);
  };
  const selectCountry = (name: string) => {
    const marker = markers.find((item) => item.name === name);
    if (!marker) return;
    setFocusedCountry(name);
    targetLongitudeRef.current = marker.longitude;
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => { setPaused(false); setFocusedCountry(null); }, 9000);
  };

  useEffect(() => {
    const base = baseCanvasRef.current;
    const overlay = routeCanvasRef.current;
    const baseContext = base?.getContext("2d");
    const overlayContext = overlay?.getContext("2d");
    if (!base || !overlay || !baseContext || !overlayContext) return;

    const projection = geoOrthographic().rotate([-longitudeRef.current, -12]).scale(139).translate([200, 160]).clipAngle(90);
    const landPath = geoPath(projection, baseContext);
    const routePath = geoPath(projection, overlayContext);
    const land = countries.map((country) => ({ type: country.type, coordinates: country.coordinates } as GeoPermissibleObjects));
    const graticule = geoGraticule10();
    const routes = destinations.map((region) => {
      const interpolate = geoInterpolate([hub.longitude, hub.latitude], [region.longitude, region.latitude]);
      return { type: "LineString" as const, coordinates: Array.from({ length: 40 }, (_, index) => interpolate(index / 39)) };
    });

    const resize = () => {
      const bounds = base.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(bounds.width * ratio));
      const height = Math.max(1, Math.round(bounds.height * ratio));
      for (const [canvas, context] of [[base, baseContext], [overlay, overlayContext]] as const) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        context.setTransform(width / 400, 0, 0, height / 320, 0, 0);
      }
    };

    const drawBase = () => {
      projection.rotate([-longitudeRef.current, -12]);
      const ctx = baseContext;
      ctx.clearRect(0, 0, 400, 320);
      ctx.save();
      ctx.beginPath();
      ctx.arc(200, 160, 139, 0, Math.PI * 2);
      ctx.clip();
      const ocean = ctx.createRadialGradient(160, 95, 10, 200, 160, 150);
      ocean.addColorStop(0, "#3C6470");
      ocean.addColorStop(0.58, "#183D4B");
      ocean.addColorStop(1, "#091A27");
      ctx.fillStyle = ocean;
      ctx.fillRect(60, 20, 280, 280);

      const landFill = ctx.createLinearGradient(100, 30, 320, 290);
      landFill.addColorStop(0, "#91AB95");
      landFill.addColorStop(1, "#557A70");
      ctx.fillStyle = landFill;
      ctx.strokeStyle = "rgba(39,76,76,0.65)";
      ctx.lineWidth = 0.65;
      for (const shape of land) {
        ctx.beginPath();
        landPath(shape);
        ctx.fill("evenodd");
        ctx.stroke();
      }
      ctx.beginPath();
      landPath(graticule);
      ctx.strokeStyle = "rgba(214,229,222,0.18)";
      ctx.lineWidth = 0.55;
      ctx.stroke();
      const shade = ctx.createRadialGradient(150, 95, 30, 200, 160, 145);
      shade.addColorStop(0, "rgba(255,255,255,0.07)");
      shade.addColorStop(0.68, "rgba(8,21,32,0.06)");
      shade.addColorStop(1, "rgba(3,11,18,0.6)");
      ctx.fillStyle = shade;
      ctx.fillRect(60, 20, 280, 280);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(200, 160, 139, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(156,186,183,0.55)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const drawOverlay = () => {
      projection.rotate([-longitudeRef.current, -12]);
      const ctx = overlayContext;
      ctx.clearRect(0, 0, 400, 320);
      ctx.save();
      ctx.beginPath();
      ctx.arc(200, 160, 139, 0, Math.PI * 2);
      ctx.clip();
      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -dashOffsetRef.current;
      routes.forEach((route, index) => {
        ctx.beginPath();
        routePath(route);
        ctx.strokeStyle = index === activeRegion ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.48)";
        ctx.lineWidth = index === activeRegion ? 2.2 : 1.25;
        ctx.stroke();
      });
      ctx.setLineDash([]);
      const dot = (x: number, y: number, radius: number) => {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "#193A45";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      };
      for (const marker of markers) {
        if (!isOnFront(marker.longitude, marker.latitude, longitudeRef.current)) continue;
        const point = projection([marker.longitude, marker.latitude]);
        if (point) dot(point[0], point[1], marker.name === focusedCountry ? 5 : marker.regionIndex === activeRegion ? 3.5 : 2.7);
      }
      destinations.forEach((region, index) => {
        if (!isOnFront(region.longitude, region.latitude, longitudeRef.current)) return;
        const point = projection([region.longitude, region.latitude]);
        if (point) dot(point[0], point[1], index === activeRegion ? 5.5 : 3.5);
      });
      if (isOnFront(hub.longitude, hub.latitude, longitudeRef.current)) {
        const point = projection([hub.longitude, hub.latitude]);
        if (point) dot(point[0], point[1], 5.5);
      }
      ctx.restore();

      const writeLabel = (text: string, x: number, y: number, size = 9) => {
        ctx.font = `700 ${size}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#19303A";
        ctx.lineWidth = 2.8;
        ctx.strokeText(text, x, y);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(text, x, y);
      };
      const labelOffset = [20, -12, 20, -12, 20, -12, 20];
      destinations.forEach((region, index) => {
        if (!isOnFront(region.longitude, region.latitude, longitudeRef.current)) return;
        const point = projection([region.longitude, region.latitude]);
        if (point) writeLabel(region.label.toUpperCase(), Math.max(44, Math.min(355, point[0])), point[1] + labelOffset[index], 8);
      });
      if (isOnFront(hub.longitude, hub.latitude, longitudeRef.current)) {
        const point = projection([hub.longitude, hub.latitude]);
        if (point) writeLabel("Pune, India", Math.max(50, Math.min(345, point[0])), point[1] - 12, 9);
      }
      const focused = markers.find((marker) => marker.name === focusedCountry);
      if (focused && isOnFront(focused.longitude, focused.latitude, longitudeRef.current)) {
        const point = projection([focused.longitude, focused.latitude]);
        if (point) writeLabel(focused.name, Math.max(55, Math.min(345, point[0])), Math.min(294, point[1] + 20), 10);
      }
    };

    resize();
    drawBase();
    drawOverlay();
    const observer = new ResizeObserver(() => { resize(); drawBase(); drawOverlay(); });
    observer.observe(base);
    let frame = 0;
    let previousTime = 0;
    let previousBaseTime = 0;
    let lastBaseLongitude = longitudeRef.current;
    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(50, time - previousTime) : 16;
      previousTime = time;
      const target = targetLongitudeRef.current;
      if (target !== null) {
        const difference = ((target - longitudeRef.current + 540) % 360) - 180;
        if (Math.abs(difference) < 0.4) {
          longitudeRef.current = target;
          targetLongitudeRef.current = null;
        } else {
          longitudeRef.current += Math.sign(difference) * Math.min(Math.abs(difference), elapsed * 0.12);
        }
      } else if (!paused) {
        longitudeRef.current = (longitudeRef.current + elapsed * 0.006) % 360;
      }
      dashOffsetRef.current += elapsed * 0.04;
      if (time - previousBaseTime >= 45 && Math.abs(longitudeRef.current - lastBaseLongitude) >= 0.1) {
        drawBase();
        previousBaseTime = time;
        lastBaseLongitude = longitudeRef.current;
      }
      drawOverlay();
      frame = requestAnimationFrame(tick);
    };
    if (inView && !reducedMotion) frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [countries, markers, activeRegion, focusedCountry, paused, inView, reducedMotion, label]);
  return (
    <div ref={globeRef} className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[5/4] w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]" role="img" aria-label="Rotating Earth globe with continuously moving white supply routes and markers for every listed country served by Seveillar.">
        <canvas ref={baseCanvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <canvas ref={routeCanvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      </div>
      <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E95A25]">Explore the network · {markers.length} served locations</p>
          <button type="button" onClick={() => { if (resumeTimer.current) clearTimeout(resumeTimer.current); setPaused(!paused); }} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{paused ? "Resume rotation" : "Pause rotation"}</button>
        </div>
        <p className="mt-2 text-xs text-white/55">White dots mark served locations. Select a country below to locate it on the globe.</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a network region">
          {destinations.map((region, index) => (
            <button
              key={region.label}
              type="button"
              onClick={() => selectRegion(index)}
              aria-pressed={activeRegion === index}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E95A25] ${activeRegion === index ? "border-[#E95A25] bg-[#E95A25] text-white" : "border-white/20 bg-white/5 text-[#FAD1C3] hover:border-[#E95A25]/70 hover:text-white"}`}
            >
              {region.label}
            </button>
          ))}
        </div>
        <div className="mt-5 border-t border-white/10 pt-4" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-lg font-bold text-white">{active.label}</h3>
            <p className="text-xs text-[#FAD1C3]">Depot: {active.depot}</p>
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAD1C3]/70">{active.servedLabel}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {active.countries.map((country) => (
              <button key={country} type="button" onClick={() => selectCountry(country)} aria-pressed={focusedCountry === country} className={`rounded-md border px-2.5 py-1 text-xs text-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${focusedCountry === country ? "border-white bg-white/25" : "border-white/10 bg-white/[0.07] hover:border-white/50"}`}>{country}</button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/65">{active.services}</p>
        </div>
      </div>
    </div>
  );
}
