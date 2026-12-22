"use client";

import CategoryPageShell from "../../components/CategoryPageShell";
import { ProcurementSection } from "../../components/HomeSections";

export default function MedicalProcurementPage() {
  return (
    <CategoryPageShell active="medical-procurement">
      {(lang) => <ProcurementSection lang={lang} />}
    </CategoryPageShell>
  );
}

