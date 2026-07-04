import { notFound } from "next/navigation";
import { FeatureDetail } from "@/components/features/feature-detail";
import { features, getFeature } from "@/data/features";

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export default async function FeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();
  return <FeatureDetail base={feature} />;
}
