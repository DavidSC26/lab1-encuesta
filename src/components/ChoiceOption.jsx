import styles from "./ChoiceOption.module.css";

const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  // 03-08: el manejador se pasa sin paréntesis; React lo llama cuando la persona elige
  const handleChange = () => {
    console.log("Respuesta", questionId, option.value);
  };

  return (
    <div className={styles.option}>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
        className={styles.radio}
      />
      <label htmlFor={inputId} className={styles.label}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;
