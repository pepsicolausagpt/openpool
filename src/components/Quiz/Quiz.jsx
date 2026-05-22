import { useState } from "react";
import { buildLeadData } from "../../utils/buildLeadData";
import { isStepValid, validateStep } from "../../utils/validation";
import { submitLead } from "../../utils/submitLead";
import {
  businessOptions,
  poolTypeOptions,
  usageOptions,
  kidsZoneOptions,
  attractionsOptions,
  heatingOptions,
  timeframeOptions,
  deliveryOptions,
} from "../../data/quizOptions";

import StartScreen from "./StartScreen";
import ProgressBar from "./ProgressBar";
import SuccessScreen from "./SuccessScreen";
import TextInputStep from "./TextInputStep";
import RadioOptionsStep from "./RadioOptionsStep";
import CheckboxOptionsStep from "./CheckboxOptionsStep";
import ContactStep from "./ContactStep";

const createInitialFormData = () => ({
  city: "",
  business: "",
  poolType: "",
  usage: "",
  size: "",
  kidsZone: "",
  attractions: [],
  heating: "",
  timeframe: "",
  delivery: "",
  budget: "",
  firstName: "",
  phone: "",
  email: "",
});

const steps = [
  "city",
  "business",
  "poolType",
  "usage",
  "size",
  "kidsZone",
  "attractions",
  "heating",
  "timeframe",
  "delivery",
  "budget",
  "contact",
];

export default function Quiz() {
  const [screen, setScreen] = useState("quiz");
  const [formData, setFormData] = useState(createInitialFormData);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const currentStep = steps[currentStepIndex] || steps[0];
  const errors = showErrors ? validateStep(currentStep, formData) : {};
  const canGoNext = isStepValid(currentStep, formData);

  const resetQuiz = () => {
    setFormData(createInitialFormData());
    setCurrentStepIndex(0);
    setShowErrors(false);
    setIsSubmitting(false);
    setSubmitError("");
  };

  const startQuiz = () => {
    resetQuiz();
    setScreen("quiz");
  };

  const updateField = (field, value) => {
    if (submitError) {
      setSubmitError("");
    }
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const goBack = () => {
    setShowErrors(false);
    if (currentStepIndex === 0) {
      return;
    }
    setCurrentStepIndex((previous) => Math.max(previous - 1, 0));
  };

  const goNext = async () => {
    const nextErrors = validateStep(currentStep, formData);
    setShowErrors(true);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (currentStep === "contact") {
      setIsSubmitting(true);
      const leadData = buildLeadData(formData);
      try {
        await submitLead(leadData);
        setScreen("success");
      } catch (error) {
        setSubmitError(error.message || "Не удалось отправить заявку. Попробуйте еще раз.");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setShowErrors(false);
    setCurrentStepIndex((previous) => Math.min(previous + 1, steps.length - 1));
  };

  const renderStep = () => {
    switch (currentStep) {
      case "city":
        return (
          <TextInputStep
            question="Ваш город"
            label="Напишите Ваш город"
            value={formData.city}
            onChange={(val) => updateField("city", val)}
            error={errors.city}
            placeholder="Например, Москва"
          />
        );
      case "business":
        return (
          <RadioOptionsStep
            question="Какой у вас бизнес/ что планируете открывать"
            options={businessOptions}
            selectedValue={formData.business}
            onChange={(val) => updateField("business", val)}
            error={errors.business}
          />
        );
      case "poolType":
        return (
          <RadioOptionsStep
            question="Какой общественный бассейн вы планируете построить?"
            options={poolTypeOptions}
            selectedValue={formData.poolType}
            onChange={(val) => updateField("poolType", val)}
            error={errors.poolType}
          />
        );
      case "usage":
        return (
          <RadioOptionsStep
            question="Как планируете использовать бассейн?"
            options={usageOptions}
            selectedValue={formData.usage}
            onChange={(val) => updateField("usage", val)}
            error={errors.usage}
          />
        );
      case "size":
        return (
          <TextInputStep
            question="Укажите размеры желаемого бассейна"
            label="Размеры желаемого бассейна"
            value={formData.size}
            onChange={(val) => updateField("size", val)}
            error={errors.size}
            placeholder="Например, 15х8 метров"
          />
        );
      case "kidsZone":
        return (
          <RadioOptionsStep
            question="С детской зоной?"
            options={kidsZoneOptions}
            selectedValue={formData.kidsZone}
            onChange={(val) => updateField("kidsZone", val)}
            error={errors.kidsZone}
          />
        );
      case "attractions":
        return (
          <CheckboxOptionsStep
            question="Выберите аттракционы, если они необходимы"
            options={attractionsOptions}
            selectedValues={formData.attractions}
            onChange={(val) => updateField("attractions", val)}
            error={errors.attractions}
          />
        );
      case "heating":
        return (
          <RadioOptionsStep
            question="Выберите вариант для подогрева воды"
            options={heatingOptions}
            selectedValue={formData.heating}
            onChange={(val) => updateField("heating", val)}
            error={errors.heating}
          />
        );
      case "timeframe":
        return (
          <RadioOptionsStep
            question="Когда планируете строительство бассейна?"
            options={timeframeOptions}
            selectedValue={formData.timeframe}
            onChange={(val) => updateField("timeframe", val)}
            error={errors.timeframe}
          />
        );
      case "delivery":
        return (
          <RadioOptionsStep
            question="Куда вам прислать расчёт стоимости?"
            options={deliveryOptions}
            selectedValue={formData.delivery}
            onChange={(val) => updateField("delivery", val)}
            error={errors.delivery}
          />
        );
      case "budget":
        return (
          <TextInputStep
            question="Ограничьте бюджет устройства бассейна суммой, которую Вы готовы потратить [рублей]"
            label="Бюджет строительства"
            value={formData.budget}
            onChange={(val) => updateField("budget", val)}
            error={errors.budget}
            placeholder="Например, 5 000 000"
          />
        );
      case "contact":
        return (
          <ContactStep
            formData={formData}
            onFieldChange={updateField}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  if (screen === "success") {
    return <SuccessScreen onRestart={startQuiz} />;
  }

  return (
    <main className="quiz-shell">
      <div className="quiz-shell__photo" aria-hidden="true" />
      <section className="quiz-panel">
        <div className="quiz-panel__top">
          {currentStepIndex > 0 ? (
            <button className="icon-button" type="button" onClick={goBack} aria-label="Назад">
              ‹
            </button>
          ) : (
            <div style={{ width: "42px", height: "42px" }} />
          )}
          <ProgressBar current={currentStepIndex} total={steps.length} />
        </div>
        {renderStep()}
        {submitError ? <p className="submit-error">{submitError}</p> : null}
        <div className="quiz-actions">
          {currentStepIndex > 0 ? (
            <button className="button button--ghost" type="button" onClick={goBack}>
              Назад
            </button>
          ) : <span />}
          <span className="secure-note">Ваши данные защищены и не передаются третьим лицам</span>
          <button
            className="button button--primary"
            type="button"
            onClick={goNext}
            disabled={!canGoNext || isSubmitting}
          >
            {currentStep === "contact" ? (isSubmitting ? "Отправляем..." : "Отправить заявку") : "Далее"}
          </button>
        </div>
      </section>
    </main>
  );
}
