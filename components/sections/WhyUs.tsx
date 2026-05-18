const REASONS = [
  {
    number: "01",
    title: "Автор по профилю",
    description:
      "Подбираем автора под специальность и тип работы. Не берёмся за тему, если нет нужной экспертизы — это честнее, чем обещать всё подряд.",
  },
  {
    number: "02",
    title: "Уникальность с подтверждением",
    description:
      "Проверяем по Antiplagiat.ru перед сдачей и прикладываем протокол к файлу. Если показатель ниже оговорённого — дорабатываем за наш счёт.",
  },
  {
    number: "03",
    title: "Чёткие сроки",
    description:
      "Согласовываем дедлайн в начале и придерживаемся его. Если видим риск задержки — предупреждаем заранее, не в день сдачи.",
  },
  {
    number: "04",
    title: "Правки без ограничений",
    description:
      "Замечания научрука исправляем бесплатно — столько раз, сколько нужно. Работаем с вами до принятия работы, не бросаем после оплаты.",
  },
] as const;

export function WhyUs() {
  return (
    <section id="why-us" className="bg-background">
      <div className="container-narrow section-padding">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Наши преимущества</span>
          <h2 className="section-title mt-4">Почему выбирают нас</h2>
          <p className="section-subtitle mt-4 max-w-lg">
            Не обещаем невозможного. Делаем то, что входит в договорённость, — и делаем это хорошо.
          </p>
        </div>

        {/* Reasons */}
        <div className="grid gap-0 sm:grid-cols-2">
          {REASONS.map((reason, i) => (
            <div
              key={reason.number}
              className={`group relative flex gap-7 p-8 transition-all duration-300 hover:bg-surface sm:p-10 ${
                i % 2 === 0 ? "sm:border-r sm:border-border" : ""
              } border-b border-border last:border-b-0 sm:[&:nth-child(3)]:border-b-0`}
            >
              {/* Subtle top border accent on hover */}
              <div className="absolute left-0 top-0 h-[1px] w-0 bg-gradient-to-r from-primary/60 to-transparent transition-all duration-500 group-hover:w-full" />

              <div className="shrink-0 pt-0.5">
                <span className="text-[3.5rem] font-thin leading-none tracking-[-0.04em] text-border-light transition-all duration-400 group-hover:text-primary/25 sm:text-[4.5rem]">
                  {reason.number}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="mb-2.5 text-[1.0625rem] font-normal text-foreground transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-[0.875rem] leading-[1.75] text-muted">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
