import styles from "./RegisterForm.module.css";

const RegisterForm = () => {
  // Evita que el envío recargue la página y borre las respuestas de la encuesta
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="register-name" className={styles.label}>
          Nombre completo
        </label>
        <input id="register-name" name="name" type="text" autoComplete="name" required className={styles.input} />
      </div>

      <div className={styles.field}>
        <label htmlFor="register-email" className={styles.label}>
          Correo institucional
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby="register-email-help"
          className={styles.input}
        />
        <p id="register-email-help" className={styles.help}>
          Usa tu correo @espe.edu.ec.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="register-career" className={styles.label}>
          Carrera
        </label>
        <select id="register-career" name="career" required defaultValue="" className={styles.input}>
          <option value="" disabled>
            Elige tu carrera
          </option>
          <option value="software">Ingeniería de Software</option>
          <option value="ti">Tecnologías de la Información</option>
          <option value="telecom">Telecomunicaciones</option>
        </select>
      </div>

      <button type="submit" className={styles.button}>
        Registrarme
      </button>
    </form>
  );
};

export default RegisterForm;
