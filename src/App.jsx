import { useState } from "react";
import { Section } from "./components/Section";
import { FeedbackOptions } from "./components/FeedbackOptions";
import { Statistics } from "./components/Statistics";

const App = () => {
  const [good, setStateOfGood] = useState(0);
  const [neutral, setStateOfNeutral] = useState(0);
  const [bad, setStateOfBad] = useState(0);

  const handleFeedback = (el) => {
    if (el.target.innerHTML === "Good") {
      setStateOfGood(good + 1);
    } else if (el.target.innerHTML === "Neutral") {
      setStateOfNeutral(neutral + 1);
    } else if (el.target.innerHTML === "Bad") {
      setStateOfBad(bad + 1);
    }
  }

  const countPositivePercentage = (good, neutral, bad) => {
    const total = good + neutral + bad;

    return Math.round(good / total * 100);
  }

  return (
    <>
      <Section title="Please leave feedback">
        <FeedbackOptions options={["Good", "Neutral", "Bad"]} onLeaveFeedback={handleFeedback} />
      </Section>

      <Section title="Statistics">
        <Statistics
          good={good}
          bad={bad}
          neutral={neutral}
          total={good + bad + neutral}
          positivePercentage={countPositivePercentage(good, neutral, bad)}
        />
      </Section>
    </>
  )
}

export default App
