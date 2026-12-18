/**
 * Builds country-aware WhatsApp contact links for ArkMed Network partners.
 * - Automatically writes the pre-filled WhatsApp message in the native language
 *   of the partner's base country (Azerbaijan -> AZ, Türkiye -> TR, Germany -> DE,
 *   UAE -> AR, Russia -> RU, South Korea -> KO, Italy -> IT, Spain -> ES, etc.).
 * - Dynamically includes the exact ArkMed client discount % configured for that
 *   specific partner (clientDiscountRate), omitting it gracefully if unset.
 */

const COUNTRY_LANG_MAP = [
  { match: ["azerbaijan", "azərbaycan", "азербайджан", "أذربيجان"], code: "az", label: "Azərbaycan" },
  { match: ["türkiye", "turkiye", "turkey", "турция", "تركيا"], code: "tr", label: "Türkçe" },
  { match: ["germany", "deutschland", "almaniya", "германия", "ألمانيا", "austria", "switzerland", "isveçrə", "швейцария", "سويسرا"], code: "de", label: "Deutsch" },
  { match: ["uae", "united arab emirates", "dubai", "bəə", "оаэ", "الإمارات", "saudi", "qatar", "kuwait", "bahrain", "oman", "egypt", "jordan"], code: "ar", label: "العربية" },
  { match: ["russia", "rusiya", "россия", "روسيا", "belarus", "kazakhstan"], code: "ru", label: "Русский" },
  { match: ["south korea", "korea", "cənubi koreya", "южная корея", "كوريا"], code: "ko", label: "한국어" },
  { match: ["italy", "italiya", "италия", "إيطاليا"], code: "it", label: "Italiano" },
  { match: ["spain", "ispaniya", "испания", "إسبانيا"], code: "es", label: "Español" },
  { match: ["france", "fransa", "франция", "فرنسا"], code: "fr", label: "Français" },
  { match: ["georgia", "gürcüstan", "грузия", "جورجيا"], code: "ka", label: "ქართული" },
  { match: ["united kingdom", "uk", "united states", "usa", "singapore", "india", "australia", "canada"], code: "en", label: "English" },
];

export function getPartnerMessageLanguage(country = "") {
  const norm = String(country || "").trim().toLowerCase();
  if (!norm) return { code: "en", label: "English" };
  for (const entry of COUNTRY_LANG_MAP) {
    if (entry.match.some((m) => norm.includes(m))) {
      return { code: entry.code, label: entry.label };
    }
  }
  return { code: "en", label: "English" };
}

function formatDiscountValue(rate) {
  if (rate === null || rate === undefined || rate === "") return null;
  const num = Number(rate);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(1)));
}

export function buildPartnerWhatsAppMessage(partner) {
  if (!partner) return "";
  const { code } = getPartnerMessageLanguage(partner.country);
  const name = String(partner.name || "").trim();
  const discount = formatDiscountValue(partner.clientDiscountRate);

  switch (code) {
    case "az":
      return discount
        ? `Salam, ${name}! Məlumat almaq istəyirəm, nömrənizi ArkMed vasitəsilə əldə etdim (ArkMed müştəriləri üçün ${discount}% endirimlə).`
        : `Salam, ${name}! Məlumat almaq istəyirəm, nömrənizi ArkMed vasitəsilə əldə etdim.`;
    case "tr":
      return discount
        ? `Merhaba ${name}, bilgi almak istiyorum. Numaranızı ArkMed üzerinden aldım (ArkMed müşterilerine özel %${discount} indirim ile).`
        : `Merhaba ${name}, bilgi almak istiyorum. Numaranızı ArkMed üzerinden aldım.`;
    case "de":
      return discount
        ? `Hallo ${name}, ich möchte gerne weitere Informationen erhalten. Ich habe Ihre Nummer über ArkMed bekommen (mit ${discount}% ArkMed-Rabatt).`
        : `Hallo ${name}, ich möchte gerne weitere Informationen erhalten. Ich habe Ihre Nummer über ArkMed bekommen.`;
    case "ar":
      return discount
        ? `مرحباً ${name}، أود الحصول على معلومات. لقد حصلت على رقمكم من خلال ArkMed (مع خصم ${discount}% لعملاء ArkMed).`
        : `مرحباً ${name}، أود الحصول على معلومات. لقد حصلت على رقمكم من خلال ArkMed.`;
    case "ru":
      return discount
        ? `Здравствуйте, ${name}! Хотел(а) бы получить информацию. Я взял(а) ваш номер через ArkMed (со скидкой ${discount}% от ArkMed).`
        : `Здравствуйте, ${name}! Хотел(а) бы получить информацию. Я взял(а) ваш номер через ArkMed.`;
    case "ko":
      return discount
        ? `안녕하세요 ${name}님, 정보를 문의드립니다. ArkMed를 통해 연락처를 확인했습니다 (ArkMed 고객 ${discount}% 할인 혜택 포함).`
        : `안녕하세요 ${name}님, 정보를 문의드립니다. ArkMed를 통해 연락처를 확인했습니다.`;
    case "it":
      return discount
        ? `Salve ${name}, vorrei ricevere informazioni. Ho trovato il vostro numero tramite ArkMed (con il ${discount}% di sconto ArkMed).`
        : `Salve ${name}, vorrei ricevere informazioni. Ho trovato il vostro numero tramite ArkMed.`;
    case "es":
      return discount
        ? `Hola ${name}, me gustaría recibir información. Obtuve su número a través de ArkMed (con un ${discount}% de descuento de ArkMed).`
        : `Hola ${name}, me gustaría recibir información. Obtuve su número a través de ArkMed.`;
    case "fr":
      return discount
        ? `Bonjour ${name}, je souhaite obtenir des informations. J'ai obtenu votre numéro via ArkMed (avec ${discount}% de réduction ArkMed).`
        : `Bonjour ${name}, je souhaite obtenir des informations. J'ai obtenu votre numéro via ArkMed.`;
    case "ka":
      return discount
        ? `გამარჯობა ${name}, მსურს ინფორმაციის მიღება. თქვენი ნომერი ArkMed-ის მეშვეობით ვიპოვე (ArkMed-ის ${discount}% ფასდაკლებით).`
        : `გამარჯობა ${name}, მსურს ინფორმაციის მიღება. თქვენი ნომერი ArkMed-ის მეშვეობით ვიპოვე.`;
    default:
      return discount
        ? `Hello ${name}, I would like to get information and I got your number from ArkMed with a ${discount}% discount.`
        : `Hello ${name}, I would like to get information and I got your number from ArkMed.`;
  }
}

export function cleanWhatsAppDigits(phone = "") {
  let digits = String(phone || "").replace(/[^\d]/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  return digits;
}

export function buildPartnerWhatsAppUrl(partner) {
  const digits = cleanWhatsAppDigits(partner?.phone);
  if (!digits) return "";
  const message = buildPartnerWhatsAppMessage(partner);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

