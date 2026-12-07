import { useState } from "react";
import styles from "./App.module.css";
import questions from "./data/questions.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import QuestionCard from "./components/QuestionCard.jsx";
import ChoiceOption from "./components/ChoiceOption.jsx";
import TextAnswer from "./components/TextAnswer.jsx";
import AdminQuestionForm from "./components/AdminQuestionForm.jsx";

// Las opciones siguen escritas a mano (las listas con map llegan en el capítulo 04)
const [q1, q2, q3] = questions;

const App = () => {
  // answers vive en App, el padre común de Header y de las preguntas: un solo dueño
  // Forma: { idDePregunta: valor }, por ejemplo { 1: "lt2", 3: "Una app" }
  const [answers, setAnswers] = useState({});

  // Nunca se muta answers: se reemplaza por un objeto nuevo con spread
  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  // Enviar todavía no manda nada a un servidor: solo evita que el navegador recargue
  // la página (y se pierdan las respuestas) al pulsar «Enviar respuestas» o Enter
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleClear = () => {
    setAnswers({});
  };

  // El progreso es un dato derivado: se calcula en cada render, no va en otro useState
  const answered = Object.values(answers).filter((value) => value.trim() !== "").length;

  return (
    <>
      <Header answered={answered} total={questions.length} />
      <main className={styles.main}>
        <Panel title="Registro">
          <RegisterForm />
        </Panel>

        <Panel title="Preguntas">
          <form className={styles.survey} onSubmit={handleSubmit}>
            {/* 03-10: los datos bajan (checked, value) y los eventos suben (onAnswer) */}
            <QuestionCard question={q1} number={1} total={questions.length}>
              <ChoiceOption
                questionId={q1.id}
                option={q1.options[0]}
                checked={answers[q1.id] === q1.options[0].value}
                onAnswer={handleAnswer}
              />
              <ChoiceOption
                questionId={q1.id}
                option={q1.options[1]}
                checked={answers[q1.id] === q1.options[1].value}
                onAnswer={handleAnswer}
              />
              <ChoiceOption
                questionId={q1.id}
                option={q1.options[2]}
                checked={answers[q1.id] === q1.options[2].value}
                onAnswer={handleAnswer}
              />
            </QuestionCard>

            <QuestionCard question={q2} number={2} total={questions.length}>
              <ChoiceOption
                questionId={q2.id}
                option={q2.options[0]}
                checked={answers[q2.id] === q2.options[0].value}
                onAnswer={handleAnswer}
              />
              <ChoiceOption
                questionId={q2.id}
                option={q2.options[1]}
                checked={answers[q2.id] === q2.options[1].value}
                onAnswer={handleAnswer}
              />
              <ChoiceOption
                questionId={q2.id}
                option={q2.options[2]}
                checked={answers[q2.id] === q2.options[2].value}
                onAnswer={handleAnswer}
              />
            </QuestionCard>

            <QuestionCard question={q3} number={3} total={questions.length}>
              <TextAnswer questionId={q3.id} value={answers[q3.id] ?? ""} onAnswer={handleAnswer} />
            </QuestionCard>

            <div className={styles.actions}>
              <button type="submit" className={styles.button}>
                Enviar respuestas
              </button>
              <button type="button" onClick={handleClear} disabled={answered === 0} className={styles.secondary}>
                Borrar mis respuestas
              </button>
            </div>
          </form>
        </Panel>

        <Panel title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;
