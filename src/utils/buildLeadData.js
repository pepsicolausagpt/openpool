import { LEAD_SOURCE } from "../config/constants";

export function buildLeadData(formData) {
  const createdAt = new Date().toISOString();
  const contact = {
    firstName: formData.firstName?.trim() || "",
    phone: formData.phone?.trim() || "",
    email: formData.email?.trim() || "",
  };

  return {
    source: LEAD_SOURCE,
    city: formData.city?.trim() || "",
    business: formData.business || "",
    poolType: formData.poolType || "",
    usage: formData.usage || "",
    size: formData.size?.trim() || "",
    kidsZone: formData.kidsZone || "",
    attractions: formData.attractions || [],
    heating: formData.heating || "",
    timeframe: formData.timeframe || "",
    delivery: formData.delivery || "",
    budget: formData.budget?.trim() || "",
    contact,
    createdAt,
  };
}
