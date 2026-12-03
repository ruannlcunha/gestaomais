//Data recebida: "30/11/2026"

import { MONTHS } from "../constants";

export function formatDate(date) {
  const [ano, mes, dia] = date.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function getMonth(date) {
  const [ano, mes, dia] = date.split("-");
  return MONTHS[mes]
}