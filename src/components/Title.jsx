import clsx from "clsx";

export default function Title({onclick}) {

  return (
    <section className="title-screen">
      <h1>Quizzical!</h1>
      <p>Can you answer these 5 trivia questions?</p>
      <button onClick={onclick} className="start-quiz">Start Quiz</button>
    </section>
  );
}
