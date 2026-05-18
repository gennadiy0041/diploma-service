const SERVICES = [
  {
    title: "Дипломная работа",
    description:
      "Пишем под конкретный вуз и кафедру. Изучаем методичку, согласовываем план с клиентом. Теория, практика, список литературы, оформление по ГОСТ.",
    tag: "Бакалавриат",
  },
  {
    title: "Магистерская диссертация",
    description:
      "Аналитическая работа с элементами исследования. Привлекаем авторов с опытом научных публикаций по профилю.",
    tag: "Магистратура",
  },
  {
    title: "Курсовая работа",
    description:
      "Выполняем без шаблонных вставок, учитываем стиль вашего научрука. Оформление и список источников входят в стоимость.",
    tag: "Любой курс",
  },
  {
    title: "Доработка",
    description:
      "Берём вашу работу и устраняем слабые места: структуру, источники, уникальность. Часто это дешевле, чем писать с нуля.",
    tag: "Срочно",
  },
  {
    title: "Презентация и речь",
    description:
      "Делаем слайды по готовой работе и готовим защитную речь с учётом типичных вопросов комиссии.",
    tag: "Под защиту",
  },
  {
    title: "Консультация",
    description:
      "Поможем выстроить структуру, подобрать источники, разобраться с требованиями антиплагиата. Полезно тем, кто пишет самостоятельно.",
    tag: "Бесплатно",
  },
] as const;

export function Services() {
  return (
    <section id="services" className="bg-surface">
      <div className="container-narrow section-padding">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Что мы делаем</span>
          <h2 className="section-title mt-4">Услуги</h2>
          <p className="section-subtitle mt-4 max-w-lg">
            Помогаем на каждом этапе — от выбора темы до успешной защиты.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden bg-surface p-8 transition-all duration-400 hover:bg-surface-2 sm:p-10"
            >
              {/* Left border accent */}
              <div className="absolute left-0 top-0 h-full w-[2px] origin-bottom scale-y-0 bg-gradient-to-b from-primary/80 to-primary/20 transition-transform duration-500 group-hover:scale-y-100" />

              <div className="mb-5">
                <span className="inline-block border border-primary/30 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                  {service.tag}
                </span>
              </div>

              <h3 className="mb-3 text-[1.0625rem] font-light leading-snug text-foreground transition-colors duration-300 group-hover:text-foreground">
                {service.title}
              </h3>
              <p className="text-[0.875rem] leading-[1.7] text-muted">
                {service.description}
              </p>

              {/* Arrow indicator */}
              <div className="mt-6 flex items-center gap-2 overflow-hidden" aria-hidden="true">
                <div className="h-px w-6 bg-primary/40 transition-all duration-400 group-hover:w-10 group-hover:bg-primary" />
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="-translate-x-4 text-primary opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  <path
                    d="M1 5h8M5 1l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
