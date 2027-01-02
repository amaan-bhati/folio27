/*
 * Snapshot of github.com/amaan-bhati, pulled with the GitHub GraphQL API
 * on 2 Jan 2027. Re-pull with `gh api graphql` to refresh.
 */

export const PROFILE = {
  name: "Amaan Bhati",
  handle: "amaan-bhati",
  url: "https://github.com/amaan-bhati",
  bio: "GSoC Mentor @keploy | Ex Dev Lead at @MLSAKIIT | Ex Mentor @GSSoC24 | Tech Enthusiast | reactjs/nextjs | js/ts | AI Agents | Automation",
  status: "Shipping to production",
  joined: "Joined Nov 2021",
  followers: 132,
  following: 5,
  stars: 93,
};

/** First day (a Sunday) of the contribution grid below. */
export const GRID_START = "2025-12-28";

/** 53 weeks x 7 days of contribution counts; -1 marks days still ahead. */
export const WEEKS: number[][] = [
  [1, 16, 23, 16, 3, 2, 2],
  [2, 1, 5, 12, 7, 1, 0],
  [2, 6, 6, 3, 2, 4, 2],
  [3, 1, 1, 5, 2, 3, 2],
  [6, 2, 15, 8, 15, 4, 3],
  [5, 4, 4, 1, 1, 0, 4],
  [0, 5, 2, 14, 21, 10, 3],
  [5, 29, 12, 4, 8, 6, 4],
  [3, 3, 5, 0, 2, 0, 0],
  [3, 5, 1, 1, 5, 9, 2],
  [3, 1, 4, 5, 11, 6, 2],
  [0, 2, 3, 2, 5, 2, 3],
  [4, 5, 6, 0, 2, 3, 2],
  [3, 2, 6, 5, 3, 0, 0],
  [3, 4, 12, 23, 6, 7, 2],
  [2, 8, 21, 8, 13, 3, 0],
  [3, 4, 14, 3, 2, 6, 2],
  [2, 6, 1, 5, 32, 11, 2],
  [2, 3, 12, 6, 2, 9, 2],
  [2, 2, 3, 6, 3, 7, 3],
  [6, 5, 4, 4, 3, 1, 3],
  [1, 3, 2, 5, 1, 29, 3],
  [2, 17, 6, 0, 3, 22, 2],
  [2, 6, 12, 3, 4, 1, 1],
  [1, 4, 2, 1, 2, 0, 2],
  [3, 5, 5, 4, 4, 3, 0],
  [4, 23, 3, 0, 5, 4, 2],
  [2, 3, 4, 7, 4, 2, 3],
  [3, 10, 5, 4, 3, 0, 3],
  [8, 10, 5, 1, 1, 10, 0],
  [2, 5, 6, 8, 0, 2, 1],
  [3, 3, 4, 4, 3, 6, 0],
  [2, 5, 1, 2, 0, 1, 2],
  [1, 4, 1, 3, 5, 3, 1],
  [2, 3, 9, 6, 5, 4, 2],
  [2, 5, 7, 2, 4, 4, 0],
  [5, 5, 7, 5, 5, 6, 0],
  [2, 1, 0, 5, 1, 1, 0],
  [2, 1, 6, 8, 3, 1, 2],
  [0, 3, 7, 1, 0, 2, 0],
  [0, 11, 3, 4, 0, 5, 0],
  [0, 0, 5, 3, 3, 6, 0],
  [0, 2, 2, 4, 2, 0, 0],
  [0, 2, 4, 3, 1, 8, 0],
  [0, 6, 1, 8, 0, 1, 0],
  [0, 2, 2, 1, 2, 9, 0],
  [0, 1, 0, 3, 2, 2, 0],
  [0, 3, 11, 1, 1, 24, 0],
  [0, 2, 7, 0, 3, 5, 0],
  [0, 3, 6, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 13, 4, 0],
  [40, 33, 22, 32, 5, 6, 13],
];

export const STATS = [
  { label: "Overall contributions", value: 5699, note: "Since 2021" },
  { label: "Contributions in 2026", value: 1522, note: "Last year" },
  { label: "Current streak", value: 7, note: "Days" },
  { label: "Longest streak", value: 171, note: "Days" },
  { label: "Public repositories", value: 340, note: "Across GitHub" },
  { label: "Open source projects", value: 27, note: "Contributed to" },
  { label: "Pull requests merged", value: 239, note: "All time" },
  { label: "Code reviews done", value: 225, note: "All time" },
];

/** Colour step for a day's count (GitHub style quartiles for this year). */
export function level(count: number) {
  if (count < 0) return -1;
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}
