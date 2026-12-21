import { notFound } from "next/navigation";
import {
  MEDICAL_SERVICES,
  getMedicalServiceBySlug,
} from "../../../lib/medicalServicesData";
import ServiceDetailClient from "./ServiceDetailClient";

export function generateStaticParams() {
  return MEDICAL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getMedicalServiceBySlug(slug);
  if (!service) {
    return { title: "Medical Service · ArkMED" };
  }
  return {
    title: `${service.i18n.en.title} · ArkMED Medical Tourism`,
    description: service.i18n.en.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getMedicalServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceDetailClient slug={slug} />;
}

