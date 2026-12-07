import styles from "./Header.module.css";

const Header = ({ answered, total }) => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.course}>Programación Integrativa de Componentes Web</p>
        <h1 className={styles.title}>Encuesta de la clase</h1>
        <p className={styles.lead}>Regístrate, responde las preguntas y, si eres docente, agrega nuevas.</p>
        {/* aria-live="polite": el lector de pantalla anuncia el cambio sin interrumpir */}
        <p className={styles.progress} aria-live="polite">
          Respondiste {answered} de {total} preguntas
        </p>
      </div>
    </header>
  );
};

export default Header;
