export const zeroInput = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  const cleaned = value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  return cleaned;
}