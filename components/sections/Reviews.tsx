const REVIEWS = [
  {
    name: "Анастасия Ф.",
    specialty: "Финансы, ВШЭ",
    year: "2024",
    text: "Обращалась за месяц до сдачи. Сначала думала что это слишком дорого, но потом посчитала что потеря года выйдет дороже. Работу сделали за 11 дней, научрук дал два замечания — оба исправили в тот же день. Защитилась на четвёрку.",
  },
  {
    name: "Роман Д.",
    specialty: "Юриспруденция, МГУ",
    year: "2024",
    text: "Заказывал магистерскую. Долго выбирал между разными сервисами. Здесь понравилось что сразу попросили методичку и предложили план — а не просто взяли деньги. Работа нормальная, без явных шаблонов. Уникальность 83%.",
  },
  {
    name: "Екатерина Н.",
    specialty: "Психология, РГГУ",
    year: "2023",
    text: "Сама не справилась с практической частью — не хватало времени. Взяли только одну главу, написали хорошо. Хочу отметить отдельно: не кормили обещаниями — сказали реальный срок и уложились в него.",
  },
  {
    name: "Кирилл М.",
    specialty: "Строительство, МГСУ",
    year: "2023",
    text: "Брал срочно — 6 дней на курсовую. Предупредили что будет дороже, согласился. Сдал, преподаватель принял без замечаний. Была опечатка в одной таблице — исправили сразу. В целом нормально.",
  },
  {
    name: "Виктория С.",
    specialty: "Маркетинг, РЭУ",
    year: "2024",
    text: "Пришла с уже написанной работой — не прошла антиплагиат, было 54%. Переработали нормально: не прогнали через синонимайзер, а переписали проблемные куски. Получилось 81%, и читается хорошо.",
  },
  {
    name: "Павел А.",
    specialty: "IT-менеджмент, МФТИ",
    year: "2023",
    text: "Обращаюсь второй год подряд. В первый раз была курсовая. Всё стабильно, без сюрпризов. Иногда вечером отвечали не сразу — но предупреждали об этом. За предсказуемость и возвращаюсь.",
  },
] as const;

export function Reviews() {
  return (
    <section id="reviews" className="bg-background">
      <div className="container-narrow section-padding">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Отзывы</span>
          <h2 className="section-title mt-4">Что говорят студенты</h2>
          <p className="section-subtitle mt-4 max-w-lg">
            Реальные отзывы от реальных людей, которые уже защитились.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="group relative flex flex-col gap-5 border border-border bg-surface p-7 shadow-card transition-all duration-300 hover:border-border-light hover:shadow-card-hover"
            >
              {/* Decorative quote mark */}
              <div
                className="pointer-events-none absolute right-6 top-4 select-none text-[5rem] leading-none text-primary/[0.06] transition-colors duration-300 group-hover:text-primary/[0.1]"
                aria-hidden="true"
              >
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1" aria-label="Оценка: 5 из 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#c9a96e" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="relative flex-1 text-[0.875rem] leading-[1.8] text-muted">
                {review.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-light bg-surface-2 text-[11px] font-semibold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[0.875rem] font-medium text-foreground">
                    {review.name}
                  </div>
                  <div className="mt-0.5 text-[11px] tracking-wide text-muted-2">
                    {review.specialty} · {review.year}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
