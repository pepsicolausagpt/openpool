export function validateStep(stepId, formData) {
  const errors = {};
  const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

  const requireField = (field, message = "Заполните поле") => {
    const value = formData[field];
    if (Array.isArray(value) ? value.length === 0 : !value) {
      errors[field] = message;
    }
  };

  if (stepId === "city") {
    requireField("city", "Напишите Ваш город");
  }

  if (stepId === "business") {
    requireField("business", "Укажите ваш бизнес / что планируете открывать");
  }

  if (stepId === "poolType") {
    requireField("poolType", "Выберите тип бассейна");
  }

  if (stepId === "usage") {
    requireField("usage", "Выберите вариант использования");
  }

  if (stepId === "size") {
    requireField("size", "Укажите размеры желаемого бассейна");
  }

  if (stepId === "kidsZone") {
    requireField("kidsZone", "Укажите наличие детской зоны");
  }

  if (stepId === "heating") {
    requireField("heating", "Выберите вариант подогрева");
  }

  if (stepId === "timeframe") {
    requireField("timeframe", "Укажите сроки строительства");
  }

  if (stepId === "delivery") {
    requireField("delivery", "Выберите способ получения расчета");
  }

  if (stepId === "budget") {
    requireField("budget", "Укажите предполагаемый бюджет");
  }

  if (stepId === "contact") {
    requireField("firstName", "Укажите имя");
    requireField("phone", "Укажите контактный телефон");

    if (formData.phone && formData.phone.replace(/\D/g, "").length !== 11) {
      errors.phone = "Укажите номер телефона полностью";
    }

    if (formData.email && !emailPattern.test(formData.email)) {
      errors.email = "Проверьте формат email";
    }
  }

  return errors;
}

export function isStepValid(stepId, formData) {
  return Object.keys(validateStep(stepId, formData)).length === 0;
}
