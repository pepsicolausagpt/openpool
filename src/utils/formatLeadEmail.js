import { optionLabels } from "../data/quizOptions";

const formatValue = (value) => {
  if (Array.isArray(value)) {
    return value.length ? value.map((item) => optionLabels[item] || item).join(", ") : "Не выбрано";
  }

  if (value === null || value === undefined || value === "") {
    return "Не указано";
  }

  return optionLabels[value] || String(value);
};

const formatDate = (isoDate) =>
  new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate));

export function formatLeadEmail(leadData) {
  const contact = leadData.contact;

  return [
    "Новая заявка на расчет общественного бассейна",
    "",
    "Контакты клиента:",
    `Имя: ${contact.firstName || "Не указано"}`,
    `Телефон: ${formatValue(contact.phone)}`,
    `Email: ${formatValue(contact.email)}`,
    "",
    "Параметры бассейна:",
    `Город: ${leadData.city || "Не указано"}`,
    `Тип бизнеса: ${formatValue(leadData.business)}`,
    `Тип бассейна: ${formatValue(leadData.poolType)}`,
    `Использование: ${formatValue(leadData.usage)}`,
    `Размеры бассейна: ${leadData.size || "Не указано"}`,
    `Детская зона: ${formatValue(leadData.kidsZone)}`,
    `Аттракционы: ${formatValue(leadData.attractions)}`,
    `Подогрев: ${formatValue(leadData.heating)}`,
    `Сроки строительства: ${formatValue(leadData.timeframe)}`,
    `Обратная связь: ${formatValue(leadData.delivery)}`,
    `Бюджет: ${leadData.budget || "Не указано"}`,
    "",
    `Источник: ${leadData.source}`,
    `Дата заявки: ${formatDate(leadData.createdAt)}`,
  ].join("\n");
}
