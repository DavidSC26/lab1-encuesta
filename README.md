# La Encuesta de la clase · Laboratorios 1 y 2

Interfaz de la **Encuesta de la clase** hecha con React + Vite: registro, preguntas y administración.

- **Laboratorio 1:** componentes, props y children (la interfaz sin estado).
- **Laboratorio 2:** eventos y estado. Al elegir una opción o escribir, la respuesta se guarda y el encabezado dice «Respondiste N de 3 preguntas».

**Autor:** Wilson David Sangoquiza Cajamarca · Programación Integrativa de Componentes Web · ESPE · Unidad 2

## Cómo ejecutarlo

Requisitos: Node 22 LTS y npm.

```bash
npm install      # instala las dependencias (crea node_modules/)
npm run dev      # abre el servidor en http://localhost:5173
npm run lint     # revisa el código con el linter (debe terminar sin errores)
npm run build    # genera la versión de producción en dist/
```

## Estructura

```
src/
├── main.jsx                 monta <App /> en #root
├── App.jsx                  dueño del state: const [answers, setAnswers] = useState({})
├── App.module.css
├── index.css                variables globales de diseño en :root
├── components/              un componente por archivo, con export default
│   ├── Header.jsx           recibe answered y total, muestra el progreso con aria-live="polite"
│   ├── Footer.jsx
│   ├── Panel.jsx            section + h2, recibe title y children, genera su id con useId
│   ├── RegisterForm.jsx     nombre, correo y carrera
│   ├── QuestionCard.jsx     fieldset + legend + «Pregunta 1 de 3», recibe children
│   ├── ChoiceOption.jsx     un radio controlado, recibe checked y onAnswer
│   ├── TextAnswer.jsx       un textarea controlado, recibe value y onAnswer
│   └── AdminQuestionForm.jsx
├── data/questions.js        las 3 preguntas de prueba del kit
└── utils/formatProgress.js  función pura: (1, 3) → "Pregunta 1 de 3"
```

## Laboratorio 2 · Cómo fluyen los datos

```
                    App  ← answers = { 1: "gt5", 2: "lit", 3: "Una tienda" }
          ┌──────────┼───────────────────────────┐
     Header      ChoiceOption ×6              TextAnswer
 answered, total  checked ↓   onAnswer ↑     value ↓  onAnswer ↑
```

- **Dónde vive `answers`:** en `App`, porque es el padre común de `Header` (que muestra el progreso) y de las preguntas (que lo cambian). Un solo dueño para cada dato.
- **Qué baja por props:** `checked` a cada `ChoiceOption`, `value` al `TextAnswer`, y `answered` y `total` al `Header`.
- **Qué sube por `onAnswer`:** el evento. `ChoiceOption` y `TextAnswer` llaman `onAnswer(questionId, value)` y `App` reemplaza el objeto sin mutarlo: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
- **El progreso es un dato derivado:** `answered` se calcula en cada render a partir de `answers`; no se guarda en otro `useState`.
- **«Borrar mis respuestas»:** es un `<button type="button" onClick={handleClear}>` que hace `setAnswers({})`. Como los campos son controlados, todos vuelven a vacío. Está deshabilitado si no hay respuestas.
- **`Panel` reutilizable:** genera su id con `useId`, así sus tres usos (Registro, Preguntas, Administración) tienen ids únicos y cada `section` toma su nombre del `h2` en DevTools → Accessibility.
- **Qué toca React del DOM al responder:** solo lo que cambia. En Elements parpadea el texto del encabezado (y el atributo `disabled` del botón cuando cambia); el resto de la página no se vuelve a escribir.

### Comprobación con React DevTools (03-12 y 03-13)

1. Instala la extensión **React Developer Tools** y abre DevTools → **Components**.
2. Selecciona `App`: en **hooks → State** se ve el objeto `answers` cambiando al responder.
3. Selecciona una `ChoiceOption`: en **props** se ven `checked`, `onAnswer`, `option` y `questionId`; en **rendered by** se ve que la crea `App`, aunque esté dentro de `QuestionCard` (`QuestionCard` la *contiene* por `children`, pero quien la *crea* es `App`).

## Uso de IA

- **Herramienta:** Claude (Anthropic).
- **Laboratorio 1:** pedí ayuda para leer el enunciado y la rúbrica, proponer el árbol de componentes, escribir una primera versión de los componentes y los CSS Modules, y preparar los comandos de Git.
- **Laboratorio 2:** Claude implementó las secciones 03-08 a 03-11 sobre este repositorio (manejadores, `useState` en `App`, `checked`/`value`/`onAnswer`, `Panel` con `useId`) con un commit por sección, y redactó esta sección del README.
- **Qué revisé o cambié:** comprobé que cada componente esté en su archivo con `export default` y que las rutas de `import` lleven `./` y las mismas mayúsculas; revisé en DevTools → Accessibility que cada campo y cada pregunta tenga su Name; verifiqué que la consola quede sin errores ni avisos y que `npm run lint` pase. <!-- Agrega aquí lo que tú revisaste o cambiaste en el Laboratorio 2. -->
