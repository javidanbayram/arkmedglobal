"use client";

import CategoryPageShell from "../../components/CategoryPageShell";
import { ConsultingMarketingSection } from "../../components/HomeSections";

export default function HealthcareMarketingPage() {
  return (
    <CategoryPageShell active="healthcare-marketing">
      {(lang) => <ConsultingMarketingSection lang={lang} mode="marketing" />}
    </CategoryPageShell>
  );
}

