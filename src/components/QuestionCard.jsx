import styles from "./QuestionCard.module.css";
import formatProgress from "../utils/formatProgress.js";

const QuestionCard = ({ question, number, total, children }) => {
  return (
    <fieldset className={styles.card} aria-describedby={`question-${question.id}-progress`}>
      <legend id={`question-${question.id}-title`} className={styles.legend}>
        {question.text}
        {question.required ? <span className={styles.required}> (obligatoria)</span> : null}
      </legend>
      <p id={`question-${question.id}-progress`} className={styles.progress}>
        {formatProgress(number, total)}
      </p>
      <div className={styles.answers}>{children}</div>
    </fieldset>
  );
};

export default QuestionCard;
