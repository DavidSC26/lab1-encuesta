# Laboratorio 1 · La Encuesta con componentes, props y children

Interfaz de la **Encuesta de la clase** hecha con React + Vite: registro, preguntas y administración. Todavía no tiene estado: los formularios se ven, pero no guardan nada (eso llega en el Laboratorio 2).

**Autor:** Wilson David Sangoquiza Cajamarca · Programación Integrativa de Componentes Web · ESPE · Unidad 2

## Cómo ejecutarlo

Requisitos: Node 22 LTS y npm.

```bash
npm install      # instala las dependencias (crea node_modules/)
npm run dev      # abre el servidor en http://localhost:5173
npm run lint     # revisa el código con el linter (debe terminar sin errores)
```

## Estructura

```
src/
├── main.jsx                 monta <App /> en #root
├── App.jsx                  compone las tres pantallas, cada una dentro de un Panel
├── App.module.css
├── index.css                variables globales de diseño en :root
├── components/              un componente por archivo, con export default
│   ├── Header.jsx           · Footer.jsx
│   ├── Panel.jsx            section + h2, recibe id, title y children
│   ├── RegisterForm.jsx     nombre, correo y carrera
│   ├── QuestionCard.jsx     fieldset + legend + «Pregunta 1 de 3», recibe children
│   ├── ChoiceOption.jsx     un radio con su label
│   ├── TextAnswer.jsx       un textarea con nombre accesible
│   └── AdminQuestionForm.jsx
├── data/questions.js        las 3 preguntas de prueba del kit
└── utils/formatProgress.js  función pura: (1, 3) → "Pregunta 1 de 3"
```

## Uso de IA

- **Herramienta:** Claude (Anthropic).
- **Para qué se usó:** pedí ayuda para leer el enunciado y la rúbrica, proponer el árbol de componentes, escribir una primera versión de los componentes y los CSS Modules, y preparar los comandos de Git.
- **Qué revisé o cambié:** comprobé que cada componente esté en su archivo con `export default` y que las rutas de `import` lleven `./` y las mismas mayúsculas; revisé en DevTools → Accessibility que cada campo y cada pregunta tenga su Name; verifiqué que la consola quede sin errores ni avisos y que `npm run lint` pase. <!-- Agrega aquí lo que tú cambiaste: textos, colores, nombres, etc. -->
