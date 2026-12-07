import styles from "./ChoiceOption.module.css";

// Componente controlado: no guarda nada, muestra lo que App le pasa en checked
const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  // El evento sube al dueño del state: avisa qué pregunta y qué valor se eligió
  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <div className={styles.option}>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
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
