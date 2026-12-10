import { useState, useEffect } from "react";
import Title from "./components/Title";
import Quiz from './components/Quiz'

export default function App() {

  const [isTitleShown, setIsTitleShown] = useState(true)
    function showTitle(){
        setIsTitleShown(false)
    }
  return (
    <main className="app-container">
      {isTitleShown ? <Title onclick={showTitle}/> : <Quiz />}
    </main>
  );
}
