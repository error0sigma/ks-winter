import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQ_ITEMS } from "@/lib/events-content";

export function PricingFaqSection() {
  return (
    <section
      id="price"
      className="border-t border-line bg-night-900/60 py-20 text-snow lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Условия и расчёт</p>
          <h2 className="font-display text-balance mt-2 text-3xl font-semibold leading-[1.08] text-snow md:text-5xl">
            Стоимость <span className="italic font-medium text-lantern-300">сотрудничества</span>
          </h2>

          <div className="lantern-panel snow-cap mt-8 rounded-sm p-8 text-snow md:p-9">
            <div className="font-display text-base italic text-lantern-300">
              Индивидуальный расчёт по договору
            </div>
            <div className="font-display mt-3 text-4xl font-semibold text-snow tabular-nums md:text-5xl">
              от 50 000 ₽
            </div>
            <p className="mt-5 text-sm leading-relaxed text-frost-100 md:text-base">
              Стоимость зависит от формата мероприятия, даты, продолжительности и объёма подготовки.
              Обсудим вашу задачу и подберём подходящий формат сотрудничества.
            </p>
            <div className="mt-6 border-t border-white/15 pt-5 text-xs leading-relaxed text-silver">
              Возможна работа сольно или в тандеме с DJ Валерием и комплектом профессионального
              звука по официальному договору.
            </div>
            <a
              href="#contact"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-sm px-6 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-gold"
            >
              Обсудить дату и формат
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div id="faq" className="lg:col-span-7">
          <p className="font-display text-lg italic text-silver winter-eyebrow">Ответы на вопросы</p>
          <h3 className="font-display mt-1 text-2xl font-semibold text-snow md:text-3xl">
            Частые вопросы
          </h3>

          <Accordion
            type="single"
            collapsible
            className="mt-6 divide-y divide-line border-t border-b border-line"
          >
            {HOME_FAQ_ITEMS.map((item, idx) => (
              <AccordionItem key={item.question} value={`faq-${idx}`} className="border-b-0">
                <AccordionTrigger className="py-5 text-left text-base font-medium text-snow hover:text-lantern-200 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-silver md:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
