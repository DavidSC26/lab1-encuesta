import { useId } from "react";
import styles from "./Panel.module.css";

// 03-11: Panel recibe solo title y children; el id lo genera React con useId,
// así cada uso tiene un id único y el section toma su nombre del h2
const Panel = ({ title, children }) => {
  const titleId = useId();

  return (
    <section className={styles.panel} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Panel;
