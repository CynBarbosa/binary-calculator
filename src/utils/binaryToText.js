// src/utils/binaryToText.js

export function binaryToText(input) {
  const value = input.trim();

  if (!value) return "";

  const blocks = value.split(/\s+/);

  // ¿Son bloques de 8 bits?
  const isAscii = blocks.every((block) => /^[01]{8}$/.test(block));

  if (isAscii) {
    return blocks
      .map((block) => String.fromCharCode(parseInt(block, 2)))
      .join("");
  }

  // ¿Son números binarios?
  const isBinaryNumbers = blocks.every((block) => /^-?[01]+$/.test(block));

  if (isBinaryNumbers) {
    return blocks
      .map((block) => {
        const negative = block.startsWith("-");
        const binary = negative ? block.slice(1) : block;

        const decimal = parseInt(binary, 2);

        return negative ? `-${decimal}` : decimal;
      })
      .join(" ");
  }

  return "Entrada binaria no válida.";
}
