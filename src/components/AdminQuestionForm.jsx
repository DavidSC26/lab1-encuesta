import styles from "./AdminQuestionForm.module.css";

const AdminQuestionForm = () => {
  // Evita que el envío recargue la página y borre las respuestas de la encuesta
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="admin-text" className={styles.label}>
          Texto de la pregunta
        </label>
        <input id="admin-text" name="text" type="text" required className={styles.input} />
      </div>

      <div className={styles.field}>
        <label htmlFor="admin-type" className={styles.label}>
          Tipo
        </label>
        <select id="admin-type" name="type" defaultValue="single" className={styles.input}>
          <option value="single">Opción única</option>
          <option value="text">Respuesta abierta</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="admin-options" className={styles.label}>
          Opciones
        </label>
        <textarea
          id="admin-options"
          name="options"
          rows={4}
          aria-describedby="admin-options-help"
          className={styles.input}
        />
        <p id="admin-options-help" className={styles.help}>
          Escribe una opción por línea. Déjalo vacío si la respuesta es abierta.
        </p>
      </div>

      <div className={styles.check}>
        <input id="admin-required" name="required" type="checkbox" className={styles.checkbox} />
        <label htmlFor="admin-required">Obligatoria</label>
      </div>

      <button type="submit" className={styles.button}>
        Agregar pregunta
      </button>
    </form>
  );
};

export default AdminQuestionForm;
