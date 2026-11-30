import styles from "./TextAnswer.module.css";

const TextAnswer = ({ questionId }) => {
  return (
    <textarea
      id={`question-${questionId}-answer`}
      name={`question-${questionId}`}
      rows={4}
      aria-labelledby={`question-${questionId}-title`}
      placeholder="Escribe tu respuesta"
      className={styles.textarea}
    />
  );
};

export default TextAnswer;
