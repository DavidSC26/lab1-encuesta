import styles from "./TextAnswer.module.css";

const TextAnswer = ({ questionId }) => {
  // 03-08: se llama una vez por cada tecla, con el texto completo del textarea
  const handleChange = (event) => {
    console.log("Respuesta", questionId, event.target.value);
  };

  return (
    <textarea
      id={`question-${questionId}-answer`}
      name={`question-${questionId}`}
      rows={4}
      aria-labelledby={`question-${questionId}-title`}
      placeholder="Escribe tu respuesta"
      onChange={handleChange}
      className={styles.textarea}
    />
  );
};

export default TextAnswer;
