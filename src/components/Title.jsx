import { useState } from "react";
import clsx from "clsx";

export default function Title() {

    const [isTitleShown, setIsTitleShown] = useState(true)
    function showTitle(){
        setIsTitleShown(false)
    }
  return (
    <section className={clsx('title-screen', {'hidden':!isTitleShown})}>
      <h1>Quizzical</h1>
      <button onClick={showTitle} className="start-quiz">Start Quiz</button>
    </section>
  );
}
