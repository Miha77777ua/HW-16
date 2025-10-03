import { Notification } from "./Notification";

export const Statistics = ({ good, neutral, bad, total, positivePercentage }) => {
  return (
    <>
      {((good > 0 || neutral > 0 || bad > 0) && <ul className="feedback">
        <li>Good: {good}</li>
        <li>Neutral: {neutral}</li>
        <li>Bad: {bad}</li>
        <li>Total: {total}</li>
        <li>Positive feedback: {positivePercentage}%</li>
      </ul>) || <Notification text="No feedbacks yet!" />}
    </>
  )
}

