export function convertToBinary(text) {
  if (!text.trim()) return "";

  return text
    .split("")
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
}
