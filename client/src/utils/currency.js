// Formats a number as Kenyan Shillings, e.g. formatKES(370000) -> "KES 370,000"
export function formatKES(amount) {
  return `KES ${Number(amount).toLocaleString('en-KE')}`;
}
