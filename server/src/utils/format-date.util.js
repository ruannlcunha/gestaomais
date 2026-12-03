
export function formatTimeStamp(timestamp) {
  if (!timestamp) return null;
  const data = new Date(timestamp);
  if (Number.isNaN(data.getTime())) return null;

  const ano = data.getUTCFullYear();
  const mes = String(data.getUTCMonth() + 1).padStart(2, "0");
  const dia = String(data.getUTCDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}