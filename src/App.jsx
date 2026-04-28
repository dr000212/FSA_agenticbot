import { useState } from "react";
import AlertsList from "./components/AlertsList";
import AnswerCard from "./components/AnswerCard";
import ErrorState from "./components/ErrorState";
import ExampleQuestions from "./components/ExampleQuestions";
import Header from "./components/Header";
import LoadingState from "./components/LoadingState";
import QuestionInput from "./components/QuestionInput";
import { askFoodSafetyAgent } from "./services/api";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputError, setInputError] = useState("");
  const [apiError, setApiError] = useState("");

  async function submitQuestion(nextQuestion = question) {
    const trimmedQuestion = nextQuestion.trim();

    if (!trimmedQuestion) {
      setInputError("Please enter a question.");
      return;
    }

    setQuestion(trimmedQuestion);
    setInputError("");
    setApiError("");
    setAnswer("");
    setAlerts([]);
    setLoading(true);

    try {
      const data = await askFoodSafetyAgent(trimmedQuestion);
      setAnswer(data.answer || "The agent did not return a written answer.");
      setAlerts(Array.isArray(data.retrieved_alerts) ? data.retrieved_alerts : []);
    } catch (error) {
      console.error(error);
      setApiError(
        error.message.includes("VITE_API_URL")
          ? "Add your AWS API Gateway URL to VITE_API_URL, then restart the dev server."
          : "Something went wrong while contacting the Food Safety Agent. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleExampleSelect(example) {
    setQuestion(example);
    submitQuestion(example);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8f5] text-slate-950">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(115deg,_rgba(6,78,59,0.10)_0%,_rgba(255,255,255,0)_36%),linear-gradient(180deg,_rgba(255,255,255,0.9)_0%,_rgba(232,241,235,0.95)_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(15,23,42,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.10)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Header />

        <div className="space-y-5 rounded-lg border border-white/70 bg-white/65 p-3 shadow-soft backdrop-blur sm:p-4">
          <ExampleQuestions disabled={loading} onSelect={handleExampleSelect} />
          <QuestionInput
            error={inputError}
            loading={loading}
            onQuestionChange={(value) => {
              setQuestion(value);
              if (inputError) setInputError("");
            }}
            onSubmit={() => submitQuestion()}
            question={question}
          />
        </div>

        <div className="space-y-5">
          {loading ? <LoadingState /> : null}
          <ErrorState message={apiError} />
          <AnswerCard answer={answer} />
          <AlertsList alerts={alerts} hasAnswer={Boolean(answer)} />
        </div>
      </div>
    </main>
  );
}
