"use client";

import { useEffect, useState } from "react";
import { GDG_EVENTS, type GdgEvent } from "@/lib/events";
import {
  MEDIA_ITEMS,
  TEAM_CATEGORIES,
  type MediaCarouselItem,
  type TeamCategory,
} from "@/lib/site-data";
import {
  PAST_TEAM_COHORTS,
  type PastTeamCohort,
} from "@/lib/team-archive";

export type LiveMediaItem = MediaCarouselItem & {
  readonly id?: string;
  readonly sortOrder?: number;
};

let cachedEvents: readonly GdgEvent[] | null = null;
let cachedTeam: readonly TeamCategory[] | null = null;
let cachedMedia: readonly LiveMediaItem[] | null = null;
let cachedArchive: readonly PastTeamCohort[] | null = null;

export function useLiveEvents(): readonly GdgEvent[] {
  const [events, setEvents] = useState<readonly GdgEvent[]>(
    cachedEvents ?? GDG_EVENTS
  );

  useEffect(() => {
    if (cachedEvents) return;
    let active = true;
    fetch("/api/events")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { events?: GdgEvent[] } | null) => {
        if (active && data?.events && Array.isArray(data.events)) {
          cachedEvents = data.events;
          setEvents(data.events);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return events;
}

export function useLiveEvent(
  slug: string,
  initialEvent?: GdgEvent | null
): { readonly event: GdgEvent | null; readonly loading: boolean } {
  const fromCache = cachedEvents?.find((e) => e.slug === slug) ?? null;
  const [event, setEvent] = useState<GdgEvent | null>(
    initialEvent ?? fromCache ?? null
  );
  const [loading, setLoading] = useState<boolean>(!(initialEvent ?? fromCache));

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let active = true;
    fetch(`/api/events/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { event?: GdgEvent } | null) => {
        if (!active) return;
        if (data?.event) {
          setEvent(data.event);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { event, loading };
}

export function useLiveTeam(): readonly TeamCategory[] {
  const [categories, setCategories] = useState<readonly TeamCategory[]>(
    cachedTeam ?? TEAM_CATEGORIES
  );

  useEffect(() => {
    if (cachedTeam) return;
    let active = true;
    fetch("/api/team")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { categories?: TeamCategory[] } | null) => {
        if (active && data?.categories && Array.isArray(data.categories)) {
          cachedTeam = data.categories;
          setCategories(data.categories);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return categories;
}

export function useLiveMedia(): readonly LiveMediaItem[] {
  const [items, setItems] = useState<readonly LiveMediaItem[]>(
    cachedMedia ?? MEDIA_ITEMS
  );

  useEffect(() => {
    if (cachedMedia) return;
    let active = true;
    fetch("/api/media")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: LiveMediaItem[] } | null) => {
        if (active && data?.items && Array.isArray(data.items)) {
          cachedMedia = data.items;
          setItems(data.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return items;
}

export function useLiveTeamArchive(): readonly PastTeamCohort[] {
  const [cohorts, setCohorts] = useState<readonly PastTeamCohort[]>(
    cachedArchive ?? PAST_TEAM_COHORTS
  );

  useEffect(() => {
    if (cachedArchive) return;
    let active = true;
    fetch("/api/team-archive")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cohorts?: PastTeamCohort[] } | null) => {
        if (active && data?.cohorts && Array.isArray(data.cohorts)) {
          cachedArchive = data.cohorts;
          setCohorts(data.cohorts);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return cohorts;
}
