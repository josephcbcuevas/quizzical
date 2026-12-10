import { useState, useEffect } from "react";
import { fetchQuestions } from "../trivia";
import { nanoid } from "nanoid";

export default function Quiz() {
  const [quizQuestions, setQuizQuestions] = useState([]);
  useEffect(() => {
    fetchQuestions()
      .then((data) => setQuizQuestions(data))
      .catch((err) => console.log("Failed:", err.message));
  }, []);
  const questions = quizQuestions.map((q) => {
    return (
      <div key={nanoid()} className="question">
        <p>{q.question}</p>
        <p>{q.answers}</p>
      </div>
    );
  });

  return <section>{questions.length == 0 ? "loading..." : questions}</section>;
}
