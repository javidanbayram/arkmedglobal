export const STATIC_NETWORK_SLUGS = [
  "leylamammadova",
  "caspianmedical",
  "bosphorussmile",
  "keremaydin",
  "berlinneuro",
  "emiratesivf",
  "farhadaliyev",
  "anatoliahair",
];

const CHAR_MAP = {
  ə: "e",
  Ə: "e",
  ş: "s",
  Ş: "s",
  ğ: "g",
  Ğ: "g",
  ç: "c",
  Ç: "c",
  ö: "o",
  Ö: "o",
  ü: "u",
  Ü: "u",
  ı: "i",
  İ: "i",
  é: "e",
  á: "a",
  ã: "a",
};

export function slugifyHandle(input = "") {
  const cleaned = String(input)
    .replace(/\b(prof|dr|md|phd|do)\b\.?/gi, "")
    .replace(/[əƏşŞğĞçÇöÖüÜıİéáã]/g, (ch) => CHAR_MAP[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 32);
  return cleaned || "partner";
}

