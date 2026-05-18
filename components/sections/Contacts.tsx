import { CONTACTS } from "@/lib/constants";

const TRUST_ITEMS = [
  { label: "Предоплата после плана" },
  { label: "Один автор — от темы до защиты" },
  { label: "Конфиденциально" },
  { label: "Правки входят в стоимость" },
] as const;

const ONBOARDING_STEPS = [
  { num: "01", text: "Напишите тему, вуз и срок — хватит двух строк" },
  { num: "02", text: "Ответим с оценкой стоимости за 30 минут" },
  { num: "03", text: "Согласуете план — и только потом предоплата" },
] as const;

export function Contacts() {
  return (
    <section id="contacts" className="relative overflow-hidden bg-background">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.055] blur-[120px]" />

      <div className="container-narrow section-padding relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          {/* Label */}
          <div className="mb-6 inline-flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">
              Связаться с нами
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Heading */}
          <h2 className="section-title">Расскажите о вашей работе</h2>
          <p className="section-subtitle mx-auto mt-4 max-w-md">
            Напишите тему, вуз и срок — ответим с оценкой стоимости и
            сроков. Без обязательств. Консультация бесплатна.
          </p>

          {/* Onboarding steps */}
          <div className="mt-10 flex flex-col gap-4 text-left sm:flex-row sm:gap-6">
            {ONBOARDING_STEPS.map((step) => (
              <div key={step.num} className="flex items-start gap-3 sm:flex-1">
                <span className="mt-px shrink-0 text-[11px] font-semibold text-primary/50">
                  {step.num}
                </span>
                <p className="text-[0.8125rem] leading-[1.6] text-muted">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <div className="flex w-full flex-col items-center gap-1.5 sm:w-auto">
              <a
                href={CONTACTS.whatsapp.urlWithMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <WhatsAppIcon />
                Написать в WhatsApp
              </a>
              <span className="text-[10px] text-muted-2">Ответим за 30 минут</span>
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 sm:w-auto">
              <a
                href={CONTACTS.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full sm:w-auto"
              >
                <TelegramIcon />
                Написать в Telegram
              </a>
              <span className="text-[10px] text-muted-2">Удобно для документов</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {TRUST_ITEMS.map((item, i) => (
              <span
                key={item.label}
                className="flex items-center gap-1.5 text-[11px] tracking-wider text-muted-2 uppercase"
              >
                {i > 0 && (
                  <span className="hidden text-border-light sm:inline">·</span>
                )}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="text-primary/60"
                  aria-hidden="true"
                >
                  <path
                    d="M1.5 5.5L3.5 7.5L8.5 2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {item.label}
              </span>
            ))}
          </div>

          {/* Contact details */}
          <div className="mt-14 grid gap-6 border-t border-border pt-12 sm:grid-cols-2">
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                  WhatsApp
                </span>
                <span className="rounded-sm bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-primary">
                  Предпочтительно
                </span>
              </div>
              <a
                href={CONTACTS.whatsapp.urlWithMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg font-light tracking-wide text-foreground transition-colors duration-200 hover:text-primary"
              >
                {CONTACTS.whatsapp.number}
              </a>
            </div>
            <div className="text-center">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                Telegram
              </div>
              <a
                href={CONTACTS.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg font-light tracking-wide text-foreground transition-colors duration-200 hover:text-primary"
              >
                {CONTACTS.telegram.username}
              </a>
            </div>
          </div>

          <p className="mt-8 text-[10px] tracking-[0.22em] text-muted-2 uppercase">
            Работаем с 8:00 до 24:00 · Отвечаем в день обращения
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}
