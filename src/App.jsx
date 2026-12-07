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

const App = () => {
  // 03-09: las respuestas se guardan en el state como { idDePregunta: valor }
  const [answers, setAnswers] = useState({});

  // Nunca se muta answers: se reemplaza por un objeto nuevo con spread
  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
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
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <form className={styles.survey}>
            <QuestionCard question={questions[0]} number={1} total={questions.length}>
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[0]} onAnswer={handleAnswer} />
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[1]} onAnswer={handleAnswer} />
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[2]} onAnswer={handleAnswer} />
            </QuestionCard>

            <QuestionCard question={questions[1]} number={2} total={questions.length}>
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[0]} onAnswer={handleAnswer} />
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[1]} onAnswer={handleAnswer} />
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[2]} onAnswer={handleAnswer} />
            </QuestionCard>

            <QuestionCard question={questions[2]} number={3} total={questions.length}>
              <TextAnswer questionId={questions[2].id} onAnswer={handleAnswer} />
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

        <Panel id="admin" title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;
