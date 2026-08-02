# 🔵 Binary Calculator

Una aplicación web desarrollada con **React.js** que permite convertir texto o números a código binario mediante una interfaz moderna, minimalista y completamente responsive.

Este proyecto fue desarrollado como práctica de Front-End aplicando una arquitectura modular con React, Hooks personalizados, servicios y utilidades.

---

# 🚀 Tecnologías

- React.js
- JavaScript ES6+
- HTML5
- CSS3
- Vite
- LocalStorage

---

# ✨ Características

- Conversión de texto a código binario.
- Conversión de números ingresados por el usuario.
- Copiar el resultado al portapapeles.
- Guardar manualmente una conversión en el historial.
- Eliminar el historial completo.
- Persistencia de datos utilizando LocalStorage.
- Diseño responsive.
- Interfaz minimalista.
- Animaciones CSS.

---

# 📂 Arquitectura del proyecto

```
src/

components/
│
├── Header/
├── InputBox/
├── Button/
├── Result/
├── CopyButton/
├── SaveButton/
├── History/
└── Footer/

hooks/
└── useHistory.js

services/
└── historyService.js

utils/
└── binaryConverter.js

App.jsx
App.css
index.css
main.jsx
```

---

# 📁 Componentes

## Header

Muestra el título y la descripción de la aplicación.

## InputBox

Permite ingresar el texto o número que será convertido.

## Button

Realiza la conversión.

## Result

Muestra el resultado obtenido.

## CopyButton

Copia el resultado al portapapeles.

## SaveButton

Permite guardar manualmente una conversión en el historial.

## History

Muestra todas las conversiones guardadas por el usuario.

## Footer

Información del proyecto.

---

# ⚙ Funcionamiento

1. El usuario escribe un texto o número.
2. Presiona **Convertir**.
3. La aplicación genera el código binario.
4. El usuario puede copiar el resultado.
5. Si lo desea, puede guardarlo en el historial.
6. El historial queda almacenado en LocalStorage.

---

# 💾 LocalStorage

Cada conversión guardada contiene la siguiente información:

```javascript
{
    id: Date.now(),
    text: "Hola",
    binary: "01001000 01101111 01101100 01100001",
    date: "02/08/2026 18:30"
}
```

---

# 🎨 Diseño

El proyecto utiliza una interfaz minimalista con una paleta basada en tonos oscuros.

| Elemento        | Color   |
| --------------- | ------- |
| Fondo           | #050505 |
| Tarjeta         | #111827 |
| Azul principal  | #00A8FF |
| Azul secundario | #38BDF8 |
| Texto           | #FFFFFF |

---

# 📱 Responsive

La aplicación se adapta automáticamente a:

- Desktop
- Tablet
- Mobile

Los botones cambian de posición dependiendo del tamaño de pantalla para mejorar la experiencia del usuario.

---

# ✨ Animaciones

- Aparición de la aplicación.
- Glow en el título.
- Hover en botones.
- Aparición del resultado.
- Animación del historial.
- Transiciones suaves.

---

# ▶ Instalación

Clonar el repositorio

```bash
git clone https://github.com/tuusuario/binary-calculator.git
```

Ingresar al proyecto

```bash
cd binary-calculator
```

Instalar dependencias

```bash
npm install
```

Ejecutar la aplicación

```bash
npm run dev
```

---

# 📌 Próximas mejoras

- Conversión Binario → Texto.
- Conversión Decimal → Binario.
- Conversión Hexadecimal.
- Descarga del historial.
- Favoritos.
- Modo oscuro / claro.
- Estadísticas.
- Búsqueda dentro del historial.

---

# 👨‍💻 Autor

Desarrollado por **Cynthia Barbosa** como proyecto de práctica utilizando React.js, JavaScript, HTML y CSS, aplicando una arquitectura modular y buenas prácticas de desarrollo Front-End.
