export const businessOptions = [
  { value: "recreation", label: "База отдыха" },
  { value: "beach", label: "Зона пляжного отдыха" },
  { value: "fitness", label: "Фитнес центр" },
  { value: "glamping", label: "Глемпинг" },
  { value: "bath", label: "Банный комплекс" },
  { value: "aquathermal", label: "Акватермальный комплекс" },
  { value: "waterpark", label: "Аквапарк" },
];

export const poolTypeOptions = [
  { value: "indoor", label: "Крытый (всесезонный)" },
  { value: "outdoor", label: "Открытый (летний)" },
  { value: "mixed", label: "Смешанный круглогодичный (крытый + открытый)" },
  { value: "undecided", label: "Пока не решено" },
];

export const usageOptions = [
  { value: "yearround", label: "Круглогодично" },
  { value: "summer", label: "Только летом" },
];

export const kidsZoneOptions = [
  { value: "yes", label: "Да" },
  { value: "no", label: "Нет" },
];

export const attractionsOptions = [
  { value: "counterflow", label: "Противоток" },
  { value: "hydromassage", label: "Гидромассаж" },
  { value: "geyser", label: "Гейзер" },
  { value: "waterfall", label: "Водопад" },
];

export const heatingOptions = [
  { value: "electric", label: "Проточный электрический нагреватель" },
  { value: "gas", label: "Теплообменник от газового котла" },
  { value: "solid_fuel", label: "Теплообменник от твердотопливного котла" },
  { value: "heat_pump", label: "Тепловой насос (вариант для сезонного использования)" },
];

export const timeframeOptions = [
  { value: "this_year", label: "В этом году" },
  { value: "next_year", label: "В следующем году" },
  { value: "soon", label: "В ближайшее время" },
];

export const deliveryOptions = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "telegram", label: "Telegram" },
  { value: "call", label: "Позвонить мне" },
];

/* ═══════════════════════════════════════
   Словарь value → label для email
   ═══════════════════════════════════════ */
export const optionLabels = Object.fromEntries(
  [
    ...businessOptions,
    ...poolTypeOptions,
    ...usageOptions,
    ...kidsZoneOptions,
    ...attractionsOptions,
    ...heatingOptions,
    ...timeframeOptions,
    ...deliveryOptions,
  ].map((option) => [option.value, option.label])
);
