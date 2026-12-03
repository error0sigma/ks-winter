import { useState } from "react";
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from "lucide-react";
import {
  EVENT_FORMAT_OPTIONS,
  buildTelegramPhoneUrl,
  buildWhatsAppUrl,
  formatFormatLabel,
  type EventFormatId,
} from "@/lib/booking";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from "@/lib/seo";

interface ContactSectionProps {
  selectedFormat: EventFormatId;
  onFormatChange: (format: EventFormatId) => void;
}

async function copyTextToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      /* ignore clipboard fallback errors */
    }
    document.body.removeChild(ta);
  }
}

export function ContactSection({ selectedFormat, onFormatChange }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    await copyTextToClipboard(CONTACT_PHONE_DISPLAY);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const telegramHref = buildTelegramPhoneUrl(CONTACT_PHONE_E164);
  const whatsappHref = buildWhatsAppUrl(CONTACT_PHONE_E164, selectedFormat);

  return (
    <section
      id="contact"
      className="border-t border-line bg-night-950/55 py-20 text-snow lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lantern-panel snow-cap flex flex-col justify-between rounded-sm p-8 text-snow md:p-10 lg:col-span-6">
          <div>
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Прямая связь</p>
            <h2 className="font-display text-balance mt-3 text-3xl font-semibold leading-[1.08] md:text-[40px]">
              Давайте создадим событие,{" "}
              <span className="italic font-medium text-lantern-300">
                которое захочется вспоминать
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-frost-100 md:text-base">
              На странице нет анкет и промежуточных форм — напишите в мессенджер или позвоните по
              прямому номеру телефона. Отвечу лично, проверю свободную дату и предложу формат
              подготовки.
            </p>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-silver">
            Отвечаю лично ежедневно с 10:00 до 22:00 по московскому времени.
          </div>
        </div>

        <div className="frost-card snow-cap flex flex-col justify-between rounded-sm border border-line p-8 text-snow md:p-10 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
              <span className="text-xs font-medium text-silver">
                Номер телефона и мессенджеры
              </span>
              <span className="text-xs font-medium text-lantern-300">Telegram · WhatsApp · Макс</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="font-display text-3xl font-semibold text-lantern-200 tabular-nums whitespace-nowrap transition-colors hover:text-white md:text-[38px]"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-line bg-night-900/60 px-4 py-2 text-xs font-medium text-snow transition-colors hover:border-lantern-300 hover:bg-night-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-lantern-300" />
                    Номер скопирован
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Скопировать номер
                  </>
                )}
              </button>
            </div>

            <div className="mt-7 border-t border-line pt-6">
              <p className="text-xs font-medium text-silver">
                Уточняете дату для формата:{" "}
                <span className="font-semibold text-snow">
                  {formatFormatLabel(selectedFormat)}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EVENT_FORMAT_OPTIONS.map((opt) => {
                  const active = opt.id === selectedFormat;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onFormatChange(opt.id)}
                      className={`border-b-2 px-1 py-1.5 text-xs font-medium transition-colors mr-3 ${
                        active
                          ? "border-lantern-400 text-snow"
                          : "border-transparent text-silver hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-gold"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Telegram</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-frost"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" />
              </a>

              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-lantern-300/60 bg-transparent px-4 py-3 text-sm font-medium text-lantern-200 transition-colors hover:bg-lantern-300 hover:text-night-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-outline-glow"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Позвонить</span>
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-silver">
            В сообщении достаточно указать дату, формат и примерное число гостей — можно написать в
            Telegram, WhatsApp или мессенджер «Макс» по номеру {CONTACT_PHONE_DISPLAY}.
          </p>
        </div>
      </div>
    </section>
  );
}
