import React from 'react';

export default function Question({ question, index, selected, onSelect }) {
  return (
    <div className="question">
      <h3>{index + 1}. {question.text}</h3>
      <ul>
        {question.options.map((opt, i) => (
          <li key={i}>
            <label>
              <input
                type="radio"
                name={`q-${index}`}
                checked={selected === i}
                onChange={() => onSelect(index, i)}
              />
              {opt}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
