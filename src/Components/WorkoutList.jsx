import React from "react";
import "./WorkoutList.css";

function WorkoutList({ activeWorkout, onSelect }) {
  const workouts = [
    "leg", "shoulder", "back", "bicep", "chest", "triceps", "abs", "forearms"
  ];

  return (
    <nav className="workout-nav">
      <ul className="workout-list">
        {workouts.map((w) => (
          <li key={w} className="workout-li">
            <button
              className={`workout-btn ${activeWorkout === w ? "active" : ""}`}
              onClick={() => onSelect(w)}
              type="button"
            >
              {w.charAt(0).toUpperCase() + w.slice(1)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default WorkoutList;
