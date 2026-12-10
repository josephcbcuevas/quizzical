export const API_URL =
  "https://opentdb.com/api.php?amount=5&category=9&difficulty=easy";

function decodeHTML(text) {
  const doc = new DOMParser().parseFromString(text, "text/html");
  return doc.documentElement.textContent;
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function fetchQuestions() {
  const res = await fetch(API_URL);
  const data = await res.json();
  if (data.response_code !== 0) {
    throw new Error(`Open Trivia DB error: code ${data.response_code}`);
  }
  return data.results.map((question) => {
    const correct = decodeHTML(question.correct_answer);
    const wrong = question.incorrect_answers.map(decodeHTML);

    return {
      question: decodeHTML(question.question),
      correct: correct,
      answers: shuffle([correct, ...wrong]),
    };
  });
}
