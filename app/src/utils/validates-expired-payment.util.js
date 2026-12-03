export function validatesExpiredPayment(payment) {
  if (payment.isPaid) return false;

  const [ano, mes, dia] = payment.dueDate.split("-").map(Number);
  const vencimentoLocal = new Date(ano, mes - 1, dia);

  const agora = new Date();
  const hojeLocal = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());

  return hojeLocal > vencimentoLocal;
}