import clsx from "clsx";

export default function Title({onclick}) {

  return (
    <section>
      <h1>Quizzical</h1>
      <button onClick={onclick} className="start-quiz">Start Quiz</button>
    </section>
  );
}
