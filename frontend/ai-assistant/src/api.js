import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // Cambiar al backend real
  headers: { "Content-Type": "application/json" },
});

export const getCompanies = (orderBy = "valuation_desc") => API.get(`/financial/companies?orderBy=${orderBy}`);
export const chatConcepts = (payload) =>
  API.post("/financial/concept", payload);

export const chatBudget = (payload) =>
  API.post("/financial/chat", payload);