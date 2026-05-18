const STEPS = [
  {
    step: "1",
    title: "Опишите задачу",
    description:
      "Напишите нам тему, вуз, кафедру и срок. Если есть методичка — пришлите: это поможет точнее оценить объём.",
  },
  {
    step: "2",
    title: "Получите расчёт",
    description:
      "В течение 30 минут ответим со стоимостью и сроками. Если тема нестандартная — можем задать уточняющие вопросы.",
  },
  {
    step: "3",
    title: "Согласуем план",
    description:
      "Перед стартом показываем план работы. Только после вашего согласия — берём предоплату и приступаем.",
  },
  {
    step: "4",
    title: "Получаете работу",
    description:
      "Сдаём файл с протоколом проверки уникальности. Если будут правки от научрука — вносим бесплатно.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface">
      <div className="container-narrow section-padding">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Процесс работы</span>
          <h2 className="section-title mt-4">Четыре шага до защиты</h2>
          <p className="section-subtitle mt-4 max-w-lg">
            Никаких сюрпризов: план согласовывается до предоплаты, работа проверяется до сдачи.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Gradient connector line — desktop only */}
          <div className="absolute top-5 left-5 right-5 hidden h-px lg:block"
            style={{
              background: "linear-gradient(to right, rgba(201,169,110,0.4) 0%, rgba(201,169,110,0.15) 50%, rgba(201,169,110,0.4) 100%)",
            }}
          />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((item) => (
              <div key={item.step} className="group relative flex flex-col gap-5">
                {/* Step box */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center border border-primary/50 bg-background transition-all duration-300 group-hover:border-primary group-hover:shadow-glow-sm">
                  <span className="text-xs font-semibold tracking-wider text-primary">
                    {item.step}
                  </span>
                  {/* Inner glow on hover */}
                  <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/5" />
                </div>

                <div>
                  <h3 className="mb-2 text-[0.9375rem] font-medium text-foreground transition-colors duration-300 group-hover:text-foreground/90">
                    {item.title}
                  </h3>
                  <p className="text-[0.875rem] leading-[1.75] text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
