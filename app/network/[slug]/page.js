import { STATIC_NETWORK_SLUGS } from "../../../lib/networkSlugs";
import PartnerProfileClient from "./PartnerProfileClient";

export function generateStaticParams() {
  return STATIC_NETWORK_SLUGS.map((slug) => ({ slug }));
}

export default async function PartnerProfilePage({ params }) {
  const { slug } = await params;
  return <PartnerProfileClient slug={slug} />;
}

