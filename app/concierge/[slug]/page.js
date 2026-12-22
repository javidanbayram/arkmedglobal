import { STATIC_NETWORK_SLUGS } from "../../../lib/networkSlugs";
import PartnerProfileClient from "../../network/[slug]/PartnerProfileClient";

export function generateStaticParams() {
  return STATIC_NETWORK_SLUGS.map((slug) => ({ slug }));
}

export default async function ConciergePartnerProfilePage({ params }) {
  const { slug } = await params;
  return <PartnerProfileClient slug={slug} />;
}

