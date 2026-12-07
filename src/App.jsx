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
  // 03-08: el manejador vive en App y se pasa sin paréntesis: onClick={handleClear}
  const handleClear = () => {
    console.log("Borrar mis respuestas");
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <form className={styles.survey}>
            <QuestionCard question={questions[0]} number={1} total={questions.length}>
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[0]} />
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[1]} />
              <ChoiceOption questionId={questions[0].id} option={questions[0].options[2]} />
            </QuestionCard>

            <QuestionCard question={questions[1]} number={2} total={questions.length}>
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[0]} />
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[1]} />
              <ChoiceOption questionId={questions[1].id} option={questions[1].options[2]} />
            </QuestionCard>

            <QuestionCard question={questions[2]} number={3} total={questions.length}>
              <TextAnswer questionId={questions[2].id} />
            </QuestionCard>

            <div className={styles.actions}>
              <button type="submit" className={styles.button}>
                Enviar respuestas
              </button>
              <button type="button" onClick={handleClear} className={styles.secondary}>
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
