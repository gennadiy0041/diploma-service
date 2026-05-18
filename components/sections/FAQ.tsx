"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    question: "Не узнает ли об этом кафедра или университет?",
    answer:
      "Мы не публикуем работы, не передаём их третьим лицам и не ведём открытых баз. Работаем без указания ФИО студента в переписке — по договорённости. Никто из нас не заинтересован в огласке.",
  },
  {
    question: "Когда нужно платить? Большая ли предоплата?",
    answer:
      "Предоплата — 30–40%, и только после того как согласовали план и вы убедились, что автор разбирается в теме. Остаток — после получения готовой работы. Не наоборот.",
  },
  {
    question: "Что если научный руководитель не примет работу?",
    answer:
      "Правки по замечаниям научрука входят в стоимость — без ограничений по количеству итераций. Работаем с вами до принятия работы. Это не маркетинговое обещание, а условие сотрудничества.",
  },
  {
    question: "Как проверяется уникальность и что получу в подтверждение?",
    answer:
      "Проверяем каждую работу по Antiplagiat.ru перед сдачей. Прикладываем скриншот протокола к файлу. Если показатель ниже обещанного — дорабатываем бесплатно.",
  },
  {
    question: "Можно заказать срочно — за 3–5 дней?",
    answer:
      "Да. Курсовую берём от 2 дней, дипломную — от 5 дней. Срочность влияет на стоимость, но не на качество. До подтверждения честно скажем — успеем или нет.",
  },
  {
    question: "Кто именно будет писать мою работу?",
    answer:
      "Подбираем автора под вашу специальность и тип работы. Это постоянная команда, не биржа случайных исполнителей. Вы можете задавать вопросы автору напрямую через нас на любом этапе.",
  },
] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="bg-surface">
      <div className="container-narrow section-padding">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Частые вопросы</span>
          <h2 className="section-title mt-4">FAQ</h2>
          <p className="section-subtitle mt-4 max-w-lg">
            Вопросы, которые задают перед первым заказом. Отвечаем прямо.
          </p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-border">
          {QUESTIONS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`transition-colors duration-200 ${isOpen ? "bg-surface-2" : ""}`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:items-center"
                >
                  <span
                    className={`text-[0.9375rem] leading-snug transition-colors duration-200 ${
                      isOpen ? "font-normal text-foreground" : "font-light text-foreground/90 group-hover:text-foreground"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`mt-1 shrink-0 transition-all duration-300 sm:mt-0 ${
                      isOpen ? "rotate-45 text-primary" : "text-muted group-hover:text-foreground"
                    }`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    >
                      <line x1="9" y1="3" x2="9" y2="15" strokeLinecap="round" />
                      <line x1="3" y1="9" x2="15" y2="9" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-350 ${
                    isOpen ? "max-h-64 pb-6" : "max-h-0"
                  }`}
                >
                  <p className="max-w-2xl text-[0.875rem] leading-[1.8] text-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
