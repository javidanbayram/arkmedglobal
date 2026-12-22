"use client";

import CategoryPageShell from "../../components/CategoryPageShell";
import { MedicalTourismSection } from "../../components/HomeSections";

export default function MedicalTourismPage() {
  return (
    <CategoryPageShell active="medical-tourism">
      {(lang) => <MedicalTourismSection lang={lang} />}
    </CategoryPageShell>
  );
}

