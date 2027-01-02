/*
 * PLACEHOLDER CONTENT, DO NOT PUBLISH AS IS.
 * Every name, role, company and quote below is mock copy from the design.
 * Replace each entry with a real testimonial (with the person's permission)
 * before this section goes live. [[double brackets]] mark the highlighted phrase.
 */

export type Voice = {
  quote: string;
  portrait: string;
  name?: { who: string; role: string; org: string; place: string };
  /** design-px placement of the bubble, the portrait and where the tail points */
  bubble: string;
  photo: string;
  tail: string;
  /** tail leans right instead of left */
  flip?: boolean;
};

export const VOICES: Voice[] = [
  {
    quote: "Amaan has an incredible eye for detail and a rare ability to turn [[complex ideas into simple, beautiful experiences.]]",
    portrait: "/voices/p1.webp",
    name: { who: "Anirudh Sharma", role: "Senior Engineer", org: "Google", place: "top-562 left-142" },
    bubble: "top-345 left-133 w-255",
    photo: "top-418 left-300 w-232",
    tail: "left-[70%]",
    flip: true,
  },
  {
    quote: "Working with Amaan was a breeze. He brings clarity to chaos and consistently [[delivers beyond expectations.]]",
    portrait: "/voices/p2.webp",
    bubble: "top-313 left-550 w-247",
    photo: "top-480 left-555 w-205",
    tail: "left-[74%]",
    flip: true,
  },
  {
    quote: "Amaan is someone who takes [[ownership like no one I've seen before.]] Dependable, consistent and incredibly talented.",
    portrait: "/voices/p3.webp",
    name: { who: "Rohit Singh", role: "Engineering Manager", org: "Atlassian", place: "top-534 left-1037" },
    bubble: "top-300 left-955 w-255",
    photo: "top-420 left-810 w-210",
    tail: "left-[34%]",
  },
  {
    quote: "From brainstorming to execution, Amaan brings creativity, structure [[and serious attention to detail]] to the table.",
    portrait: "/voices/p4.webp",
    name: { who: "Megha Reddy", role: "Founder", org: "Builders Tribe", place: "top-876 left-90" },
    bubble: "top-658 left-60 w-215",
    photo: "top-775 left-160 w-215",
    tail: "left-[40%]",
  },
  {
    quote: "Amaan doesn't just complete tasks, he [[elevates the entire product and the team around him.]]",
    portrait: "/voices/p5.webp",
    name: { who: "Arjun Agarwal", role: "Tech Lead", org: "Airbnb", place: "top-924 left-636" },
    bubble: "top-682 left-382 w-191",
    photo: "top-820 left-420 w-200",
    tail: "left-[22%]",
  },
  {
    quote: "His designs are not just visually stunning but also [[thoughtful and user-first.]] A real design thinker.",
    portrait: "/voices/p6.webp",
    bubble: "top-728 left-622 w-183",
    photo: "top-835 left-712 w-198",
    tail: "left-[52%]",
  },
  {
    quote: "One of the most [[reliable people]] I've worked with. Always calm, always focused, always gets it done.",
    portrait: "/voices/p7.webp",
    name: { who: "Vivek Menon", role: "Staff Engineer", org: "Spotify", place: "top-966 left-945" },
    bubble: "top-668 left-830 w-195",
    photo: "top-782 left-915 w-178",
    tail: "left-[64%]",
    flip: true,
  },
  {
    quote: "Amaan blends [[creativity]] with [[execution]] so effortlessly. He's someone you can trust with big responsibilities.",
    portrait: "/voices/p8.webp",
    bubble: "top-653 left-1107 w-198",
    photo: "top-805 left-1115 w-200",
    tail: "left-[26%]",
  },
];

/** Split a quote into plain and highlighted runs. */
export function runs(quote: string) {
  return quote.split(/(\[\[.*?\]\])/).filter(Boolean).map((part) =>
    part.startsWith("[[") ? { mark: true, text: part.slice(2, -2) } : { mark: false, text: part },
  );
}
