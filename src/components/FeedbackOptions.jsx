export const FeedbackOptions = ({ options, onLeaveFeedback }) => {
  return (
    <ul className="options">
      {options.map((el, id) => (
        <li key={id}>
          <button onClick={onLeaveFeedback}>{el}</button>
        </li>
      ))}
    </ul>
  )
}

