import type { ReactNode } from "react";
import { baseScenes } from "./scenes";
import { moreScenes } from "./scenes-more";

export const scenes: Record<string, () => ReactNode> = { ...baseScenes, ...moreScenes };
