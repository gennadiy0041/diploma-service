export const SITE = {
  name: "ДипломЭксперт",
  tagline: "Профессиональная помощь в написании дипломных работ",
  description:
    "Помощь в написании дипломных, курсовых и магистерских работ. Один автор от темы до защиты, подтверждённая уникальность, правки входят в стоимость.",
  url: "https://diplomexpert.ru",
} as const;

// ── Контакты ──────────────────────────────────────────────────────────────────
// Чтобы сменить номер: обновите `number`, `url` и `urlWithMessage` (три строки).
// Чтобы сменить Telegram: обновите `username` и `url`.
export const CONTACTS = {
  whatsapp: {
    number: "+77085310041",
    url: "https://wa.me/7085310041",
    // Предзаполненное сообщение: "Здравствуйте. Хочу обсудить дипломную работу."
    urlWithMessage:
      "https://wa.me/77085310041?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5.%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%B4%D0%B8%D0%BF%D0%BB%D0%BE%D0%BC%D0%BD%D1%83%D1%8E%20%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%83.",
    label: "WhatsApp",
  },
  telegram: {
    username: "@mnngkv_11",
    url: "https://t.me/mnngkv_11",
    label: "Telegram",
  },
} as const;

export const NAV_LINKS = [
  { label: "Услуги", href: "#services" },
  { label: "Почему мы", href: "#why-us" },
  { label: "Этапы", href: "#how-it-works" },
  { label: "Отзывы", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
] as const;
