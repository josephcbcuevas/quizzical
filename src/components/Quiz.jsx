import { useState, useEffect } from "react";
import { fetchQuestions } from "../trivia";
import { nanoid } from "nanoid";
import confetti from "canvas-confetti";
import clsx from "clsx";

export default function Quiz() {
  // state
  const [responses, setResponses] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);

  // derived
  const isSubmit = responses.length > 0;

  useEffect(() => {
    fetchQuestions()
      .then((data) => setQuizQuestions(data))
      .catch((err) => console.log("Failed:", err.message));
  }, []);

  function submitQuiz(formData) {
    const userResponse = quizQuestions.map((_, index) => 
      formData.get(`question${index + 1}`),
    );
    setResponses(userResponse);
    confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 }
});
  }

  const questions = quizQuestions.map((q, index) => {
    const questionId = `question${index + 1}`;
    const answersArray = q.answers.map((ans, index) => {
      const id = nanoid();
      const isCorrect = isSubmit && ans === q.correct;
      const isIncorrect =
        isSubmit && ans !== q.correct && responses.includes(ans);
      return (
        <span key={id}>
          {isSubmit ? (
            <input
              type="radio"
              id={`${id}${ans.replaceAll(" ", "")}`}
              name={questionId}
              value={ans}
              disabled
            />
          ) : (
            <input
              type="radio"
              id={`${id}${ans.replaceAll(" ", "")}`}
              name={questionId}
              value={ans}
            />
          )}
          <label
            className={clsx({
              correct: isCorrect,
              incorrect: isIncorrect,
              opac: isSubmit && !isCorrect,
            })}
            htmlFor={`${id}${ans.replaceAll(" ", "")}`}
          >
            {ans}
          </label>
        </span>
      );
    });

    return (
      <div key={nanoid()} className="question">
        <p>{q.question}</p>
        <div className="answers">{answersArray}</div>
      </div>
    );
  });

  function checkAnswers(answers) {
    const correctAnswers = answers.filter((ans, index) => {
      if (ans === quizQuestions[index].correct && ans) {
        return ans;
      }
    });

    const numCorrect = correctAnswers.length;
    return `You got ${numCorrect} correct.`;
  }

  function playAgain() {
    setResponses([]);
    setQuizQuestions([]);
    fetchQuestions().then((data) => setQuizQuestions(data));
  }

  return (
    <section>
      <form action={isSubmit ? playAgain : submitQuiz}>
        {questions.length == 0 ? (
          "Loading Questions..."
        ) : (
          <>
            {questions}
            {isSubmit ? (
              <section className="results">
                <span className="check-answers">{checkAnswers(responses)}</span>
                <button className="btn-play-again">Play Again</button>
              </section>
            ) : (
              <button className="btn-submit">Submit</button>
            )}
          </>
        )}
      </form>
    </section>
  );
}
