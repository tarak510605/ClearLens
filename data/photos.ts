import type { MemoryCard, Photo } from "@/types";

// Photos are rendered as tasteful gradient tiles (hue-based) — no external assets required.
export const photos: Photo[] = [
  { id: "p1", label: "Family dinner", hue: 28, category: "Family", aiTag: "People", keyword: "family,dinner" },
  { id: "p2", label: "Goa sunset", hue: 18, category: "Travel", aiTag: "Beach", keyword: "beach,sunset" },
  { id: "p3", label: "Simba the cat", hue: 40, category: "Pets", aiTag: "Cat", keyword: "cat" },
  { id: "p4", label: "Rent agreement", hue: 210, category: "Documents", aiTag: "Document", keyword: "contract,paperwork,signature" },
  { id: "p5", label: "Mom & Dad", hue: 340, category: "Family", aiTag: "People", keyword: "parents,couple" },
  { id: "p6", label: "Mountain trek", hue: 150, category: "Travel", aiTag: "Mountain", keyword: "mountain,hiking" },
  { id: "p7", label: "Birthday cake", hue: 320, category: "Family", aiTag: "Cake", keyword: "birthday,cake" },
  { id: "p8", label: "Beach walk", hue: 190, category: "Travel", aiTag: "Beach", keyword: "beach,ocean" },
  { id: "p9", label: "Simba napping", hue: 45, category: "Pets", aiTag: "Cat", keyword: "cat,sleeping" },
  { id: "p10", label: "Passport scan", hue: 220, category: "Documents", aiTag: "Document", keyword: "passport" },
  { id: "p11", label: "Diwali lights", hue: 12, category: "Family", aiTag: "Celebration", keyword: "diwali,lights" },
  { id: "p12", label: "City skyline", hue: 205, category: "Travel", aiTag: "City", keyword: "city,skyline" },
  { id: "p13", label: "Garden roses", hue: 350, category: "Family", aiTag: "Flowers", keyword: "roses,flowers" },
  { id: "p14", label: "Simba & yarn", hue: 38, category: "Pets", aiTag: "Cat", keyword: "kitten" },
  { id: "p15", label: "Boarding pass", hue: 215, category: "Documents", aiTag: "Document", keyword: "airport,ticket" },
  { id: "p16", label: "Temple visit", hue: 30, category: "Travel", aiTag: "Landmark", keyword: "temple,india" },
  { id: "p17", label: "Cousins", hue: 300, category: "Family", aiTag: "People", keyword: "friends,group" },
  { id: "p18", label: "Coffee art", hue: 25, category: "Family", aiTag: "Food", keyword: "coffee" },
];

export const memoryCards: MemoryCard[] = [
  {
    id: "m1",
    title: "Weekend in Goa",
    subtitle: "March · 24 photos",
    count: 24,
    hueA: 18,
    hueB: 200,
    featureId: "memories",
    keyword: "goa,beach",
    aiReason:
      "Memories grouped these because they share a location cluster (Goa) and a two-day time window, then ranked the best shots.",
  },
  {
    id: "m2",
    title: "Your pets, this year",
    subtitle: "Ongoing · 18 photos",
    count: 18,
    hueA: 40,
    hueB: 340,
    featureId: "memories",
    keyword: "cat,pet",
    aiReason:
      "Smart Search identified ‘cat’ across your library and Memories assembled the highlights of Simba.",
  },
  {
    id: "m3",
    title: "Faces you love",
    subtitle: "This month · 12 photos",
    count: 12,
    hueA: 210,
    hueB: 320,
    featureId: "face-groups",
    keyword: "friends,smiling,group",
    aiReason:
      "Face Groups clustered photos of the people who appear most often in your recent uploads.",
  },
];
