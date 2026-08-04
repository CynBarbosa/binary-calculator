// src/utils/textToBinary.js

export function textToBinary(input) {
  const value = input.trim();

  if (!value) return "";

  // Solo números enteros separados por espacios
  const integerListRegex = /^-?\d+(\s+-?\d+)*$/;

  if (integerListRegex.test(value)) {
    return value
      .split(/\s+/)
      .map((num) => {
        const number = Number(num);

        return number >= 0
          ? number.toString(2)
          : "-" + Math.abs(number).toString(2);
      })
      .join(" ");
  }

  // Texto
  return value
    .split("")
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
}
