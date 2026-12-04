import { cache } from "react";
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

export function isVisibleToStudent(publishState: PublishState, publishAt?: Date | null) {
  if (publishState === "PUBLISHED") return true;
  if (publishState === "SCHEDULED" && publishAt) return publishAt <= new Date();
  return false;
}

export const getPrimaryCourse = cache(async () => {
  return prisma.course.findFirst({ orderBy: { createdAt: "asc" } });
});
