import styles from "./TextAnswer.module.css";

// Componente controlado: el texto que se ve es el value que llega de App
const TextAnswer = ({ questionId, value, onAnswer }) => {
  // Se llama una vez por cada tecla y sube el texto completo del textarea
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <textarea
      id={`question-${questionId}-answer`}
      name={`question-${questionId}`}
      rows={4}
      aria-labelledby={`question-${questionId}-title`}
      placeholder="Escribe tu respuesta"
      value={value}
      onChange={handleChange}
      className={styles.textarea}
    />
  );
};

export default TextAnswer;
