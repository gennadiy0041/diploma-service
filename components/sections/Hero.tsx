import { CONTACTS } from "@/lib/constants";

const STATS = [
  { value: "500+", label: "Работ сдано" },
  { value: "7 лет", label: "На рынке" },
  { value: "80%+", label: "Уникальность" },
  { value: "30 мин", label: "Среднее время ответа" },
] as const;

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-background">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 70% 55% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      {/* Film grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Central glow */}
      <div className="pointer-events-none absolute top-[40%] left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[160px]" />
      {/* Top-right accent glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full bg-primary/[0.04] blur-[100px]" />
      {/* Bottom-left accent glow */}
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[350px] w-[350px] rounded-full bg-primary/[0.03] blur-[100px]" />

      <div className="container-narrow section-padding relative z-10 w-full pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="mx-auto max-w-4xl text-center">
          {/* Label */}
          <div className="mb-8 inline-flex items-center gap-3 animate-fade-in">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">
              Работаем с 2017 года
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Heading */}
          <h1 className="mb-7 animate-fade-up text-[2.6rem] font-extralight leading-[1.04] tracking-[-0.03em] text-foreground sm:text-[3.5rem] lg:text-[5.25rem]">
            Дипломные работы —
            <br />
            <span className="text-gradient font-light">под вашу кафедру</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-lg animate-fade-up text-[0.9375rem] leading-[1.8] text-muted sm:text-base" style={{ animationDelay: "0.1s" }}>
            Один автор от темы до защиты. Изучаем методичку, учитываем
            требования кафедры, подтверждаем уникальность документально.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex w-full flex-col items-center gap-1.5 sm:w-auto">
              <a
                href={CONTACTS.whatsapp.urlWithMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <WhatsAppIcon />
                Обсудить работу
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

          {/* Trust note */}
          <p className="mt-6 text-[10px] tracking-[0.22em] text-muted-2 uppercase">
            Предоплата после плана&nbsp;&nbsp;·&nbsp;&nbsp;Правки входят в стоимость&nbsp;&nbsp;·&nbsp;&nbsp;Конфиденциально
          </p>
        </div>

        {/* Stats */}
        <div className="mt-20 border-t border-border pt-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 sm:divide-x sm:divide-border">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group px-4 py-5 text-center transition-colors duration-300 first:pl-0 last:pr-0 sm:px-8"
              >
                <div className="text-[2.25rem] font-extralight leading-none tracking-[-0.02em] text-primary transition-colors duration-300 group-hover:text-primary-hover sm:text-[2.75rem]">
                  {stat.value}
                </div>
                <div className="mt-2 text-[10px] tracking-[0.22em] text-muted-2 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40" aria-hidden="true">
        <div className="h-10 w-px bg-gradient-to-b from-transparent via-border-light to-transparent" />
        <div className="h-1 w-1 rounded-full bg-primary/60" />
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
