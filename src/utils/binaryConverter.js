// src/utils/binaryConverter.js

import { textToBinary } from "./textToBinary";
import { binaryToText } from "./binaryToText";

export { textToBinary, binaryToText };

// export function convertToBinary(input) {
//   const value = input.trim();

//   if (!value) {
//     return "";
//   }

//   // Si contiene únicamente un número entero (positivo o negativo)
//   const integerListRegex = /^-?\d+(\s+-?\d+)*$/;
//   if (integerListRegex.test(value)) {
//     return value
//       .trim()
//       .split(/\s+/)
//       .map((num) => {
//         const number = Number(num);

//         return number >= 0
//           ? number.toString(2)
//           : "-" + Math.abs(number).toString(2);
//       })
//       .join(" ");
//   }

//   // Si contiene letras, espacios, símbolos o mezcla de letras y números,
//   // convertir cada carácter a binario ASCII.
//   return value
//     .split("")
//     .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
//     .join(" ");
// }
