import type { PermissionGroup } from "@/types";

export const permissionGroups: PermissionGroup[] = [
  {
    id: "face-recognition",
    title: "Face Recognition",
    icon: "ScanFace",
    color: "blue",
    permissions: [
      {
        id: "face-grouping",
        label: "Group similar faces",
        explanation: "Clusters photos of the same person into people groups.",
        privacyImpact: "Creates facial embeddings — sensitive biometric-style data.",
        benefit: "Find every photo of a person in one tap.",
        enabled: true,
      },
      {
        id: "face-suggestions",
        label: "People suggestions in Memories",
        explanation: "Lets Memories feature the people you photograph most.",
        privacyImpact: "Uses existing face groups; adds no new data.",
        benefit: "Warmer, more personal highlight collections.",
        enabled: true,
      },
    ],
  },
  {
    id: "location",
    title: "Location",
    icon: "MapPin",
    color: "green",
    permissions: [
      {
        id: "location-clustering",
        label: "Group photos by place",
        explanation: "Builds trip and city collections from photo location data.",
        privacyImpact: "Uses location history — reveals where you go.",
        benefit: "Automatic, beautifully organized trip albums.",
        enabled: true,
      },
      {
        id: "landmark-recognition",
        label: "Recognize landmarks",
        explanation: "Identifies well-known places even without GPS data.",
        privacyImpact: "Infers location from photo content.",
        benefit: "Places get organized even when GPS is missing.",
        enabled: false,
      },
    ],
  },
  {
    id: "object-detection",
    title: "Object Detection",
    icon: "Boxes",
    color: "yellow",
    permissions: [
      {
        id: "object-labels",
        label: "Detect objects and scenes",
        explanation: "Labels what appears in photos — dogs, beaches, documents.",
        privacyImpact: "Builds a detailed content map of your library.",
        benefit: "Search your photos in plain language.",
        enabled: true,
      },
    ],
  },
  {
    id: "smart-search",
    title: "Smart Search",
    icon: "Search",
    color: "yellow",
    permissions: [
      {
        id: "search-index",
        label: "Keep search index updated",
        explanation: "Indexes new photos so they’re searchable right away.",
        privacyImpact: "Stores content labels tied to your account.",
        benefit: "Instant results across your whole library.",
        enabled: true,
      },
      {
        id: "text-in-photos",
        label: "Read text in photos",
        explanation: "Recognizes text so you can search receipts and notes.",
        privacyImpact: "Extracts and indexes text from images.",
        benefit: "Find that screenshot or receipt in seconds.",
        enabled: true,
      },
    ],
  },
  {
    id: "magic-editor",
    title: "Magic Editor",
    icon: "Wand2",
    color: "red",
    permissions: [
      {
        id: "generative-edits",
        label: "Enable generative edits",
        explanation: "Lets you move, remove, and reimagine parts of a photo.",
        privacyImpact: "Processes the chosen photo in the cloud at edit time.",
        benefit: "Studio-grade edits in a couple of taps.",
        enabled: true,
      },
    ],
  },
];
