//Data recebida: "30/11/2026"

import { MONTHS } from "../constants";

export function formatDate(date) {
  const _date = date || "2000-01-01"
  const [ano, mes, dia] = _date.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function getMonth(date) {
  const _date = date || "2000-01-01"
  const [ano, mes, dia] = _date.split("-");
  return MONTHS[mes]
}