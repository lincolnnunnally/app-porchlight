import { createServerFn } from "@tanstack/react-start";
import { findPlace } from "./place-lookup";

export type GeocodeHit = {
  lat: number;
  lng: number;
  display: string;
};

export const geocodeAddress = createServerFn({ method: "POST" })
  .validator((data: { q: string }) => data)
  .handler(async ({ data }): Promise<GeocodeHit | null> => {
    const q = String(data?.q ?? "").trim();
    if (q.length < 5) return null;
    const hit = await findPlace("porchlight", { q }).catch(() => {
      throw new Error("Could not pin this address just now.");
    });
    return hit && { lat: hit.lat, lng: hit.lng, display: hit.label };
  });
