import ceremonyPhoto from "@/content/gallery/q15.webp";

const PRINCIPLES = [
  {
    num: "01",
    title: "Индивидуальная подготовка",
    description:
      "Пишу сценарий с нуля под конкретных людей — опираясь на ваши истории, общие шутки и ритм площадки.",
  },
  {
    num: "02",
    title: "Чуткость к залу и поколениям",
    description:
      "Умею объединить за одним столом друзей, молодёжь и старших родственников без неловкости и перегруза.",
  },
  {
    num: "03",
    title: "Живая импровизация и юмор",
    description:
      "Лёгкие диалоги рождаются в моменте: только интеллигентный тон, никаких пошлых или навязанных конкурсов.",
  },
  {
    num: "04",
    title: "Тандем с DJ Валерием",
    description:
      "Работаем с собственным профессиональным звуком и музыкальными отбивками или синхронизируемся с вашим диджеем.",
  },
];

export function AboutSection() {
  return (
    <>
      <section id="about" className="lamp-glow bg-night-950/80 py-20 text-snow lg:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <figure className="frost-frame overflow-hidden rounded-sm border border-white/15 bg-night-800">
              <img
                src={ceremonyPhoto}
                alt="Ксения Архарова проводит выездную свадебную церемонию с микрофоном"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover object-center"
              />
            </figure>
            <p className="mt-4 border-t border-white/15 pt-3.5 text-sm leading-relaxed text-silver">
              Москва, Московская область и выездные торжества. Живая работа с аудиторией любого
              масштаба — от камерных семейных ужинов до больших банкетов.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">О ведущей</p>

            <h2 className="font-display text-balance mt-3 text-3xl font-semibold leading-[1.08] text-snow md:text-5xl">
              Создаю атмосферу, в которой{" "}
              <span className="italic font-medium text-lantern-300">комфортно каждому гостю</span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.7] text-frost-100 md:text-[17px]">
              <p>
                Меня зовут Ксения Архарова. Более 22 лет я веду свадьбы, семейные юбилеи,
                корпоративные вечера и частные праздники. За это время провела более 600 событий и
                знаю, как важно слышать настроение зала ещё до первой паузы.
              </p>
              <p className="text-silver">
                Моё правило простое: уважение к празднику и к каждому присутствующему. Никто не
                участвует в принудительных конкурсах и неловких тостах — гости разного возраста
                чувствуют себя свободно, много смеются и проживают вечер по-настоящему тепло.
              </p>
            </div>

            <div className="mt-12 divide-y divide-white/15 border-t border-b border-white/15">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-5">
                  <div className="font-display text-xl font-medium text-lantern-300 tabular-nums sm:col-span-1">
                    {item.num}
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="text-base font-medium text-snow">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-silver sm:col-span-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Авторский принцип"
        className="winter-quote border-b border-line bg-night-900/60 py-14 text-snow lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-display text-2xl italic leading-[1.35] text-snow md:text-4xl">
            «Праздник — это не набор конкурсов по таймингу, а живой вечер, где близким легко и
            хочется быть вместе»
          </p>
          <p className="mt-5 text-sm font-medium text-lantern-300">
            Ксения Архарова · 22 года на сцене и более 600 проведённых событий
          </p>
        </div>
      </section>
    </>
  );
}
