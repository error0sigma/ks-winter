export type EventFormatId = "wedding" | "anniversary" | "corporate" | "private";

export interface EventFormatOption {
  id: EventFormatId;
  label: string;
}

export const EVENT_FORMAT_OPTIONS: EventFormatOption[] = [
  { id: "wedding", label: "Свадьба" },
  { id: "anniversary", label: "Юбилей" },
  { id: "corporate", label: "Корпоратив" },
  { id: "private", label: "Частное событие" },
];

export function formatFormatLabel(id: EventFormatId): string {
  return EVENT_FORMAT_OPTIONS.find((item) => item.id === id)?.label ?? "Мероприятие";
}

export function buildMessengerGreeting(format?: EventFormatId): string {
  if (!format) {
    return "Здравствуйте, Ксения! Хочу уточнить свободную дату и условия проведения мероприятия.";
  }
  const label = formatFormatLabel(format).toLowerCase();
  return `Здравствуйте, Ксения! Интересует проведение мероприятия (формат: ${label}). Хочу уточнить свободную дату и условия.`;
}

export function buildTelegramPhoneUrl(phoneE164: string): string {
  const digits = phoneE164.replace(/\D/g, "");
  return `https://t.me/+${digits}`;
}

export function buildWhatsAppUrl(phoneE164: string, format?: EventFormatId): string {
  const digits = phoneE164.replace(/\D/g, "");
  const text = encodeURIComponent(buildMessengerGreeting(format));
  return `https://wa.me/${digits}?text=${text}`;
}
