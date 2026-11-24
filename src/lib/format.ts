// Formatação numérica em pt-BR (vírgula decimal, ponto de milhar).
// Nunca usar toFixed() para exibir número ao usuário: ele imprime "2.40".
const formatters = new Map<number, Intl.NumberFormat>();

export function formatNumber(value: number, fractionDigits = 2): string {
  let formatter = formatters.get(fractionDigits);
  if (!formatter) {
    formatter = new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    });
    formatters.set(fractionDigits, formatter);
  }
  return formatter.format(value);
}
