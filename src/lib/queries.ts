import { cache } from "react";
import { unstable_cache } from "next/cache";
import { PublishState } from "@prisma/client";
import { prisma } from "./prisma";

/** Check if an item with publishState+publishAt should be visible to a student right now. */
export function visibleWhere(now = new Date()) {
  return {
    OR: [
      { publishState: "PUBLISHED" as PublishState },
      { publishState: "SCHEDULED" as PublishState, publishAt: { lte: now } },
    ],
  };
}

/** For models that only store publishState without publishAt (Quiz, Video, ImportantQuestion, RunningCase). */
export function publishedOnlyWhere() {
  return { publishState: "PUBLISHED" as PublishState };
}

export function isVisibleToStudent(publishState: PublishState, publishAt?: Date | string | null) {
  if (publishState === "PUBLISHED") return true;
  if (publishState === "SCHEDULED" && publishAt) return new Date(publishAt) <= new Date();
  return false;
}

const getCachedPrimaryCourse = unstable_cache(
  async () => prisma.course.findFirst({ orderBy: { createdAt: "asc" } }),
  ["primary-course-full"],
  { revalidate: 120, tags: ["portal-data"] },
);

const getCachedPrimaryCourseSummary = unstable_cache(
  async () =>
    prisma.course.findFirst({
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        code: true,
        title: true,
        facultyName: true,
        academicYear: true,
        department: true,
        semester: true,
      },
    }),
  ["primary-course-summary"],
  { revalidate: 120, tags: ["portal-data"] },
);

export const getPrimaryCourse = cache(async () => getCachedPrimaryCourse());
export const getPrimaryCourseSummary = cache(async () => getCachedPrimaryCourseSummary());

export const getCachedUnits = unstable_cache(
  async () =>
    prisma.unit.findMany({
      orderBy: { number: "asc" },
      select: { id: true, number: true, title: true, coCode: true, weightagePct: true, publishState: true, publishAt: true },
    }),
  ["portal-units-list"],
  { revalidate: 120, tags: ["portal-data"] },
);

export const getCachedSessionsSummary = unstable_cache(
  async () =>
    prisma.session.findMany({
      orderBy: { number: "asc" },
      select: { id: true, unitId: true, number: true, title: true, publishState: true, publishAt: true },
    }),
  ["portal-sessions-summary"],
  { revalidate: 120, tags: ["portal-data"] },
);
