"use client";

import CategoryPageShell from "../../components/CategoryPageShell";
import { ConsultingMarketingSection } from "../../components/HomeSections";

export default function MedicalConsultingPage() {
  return (
    <CategoryPageShell active="medical-consulting">
      {(lang) => <ConsultingMarketingSection lang={lang} mode="consulting" />}
    </CategoryPageShell>
  );
}

