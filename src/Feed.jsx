import React, { useState } from 'react';
import Stories from './Stories';
import Posts from './Posts';
import Headermo from './Headermo';
import Footermo from './Footermo';
import WorkoutList from './WorkoutList';

import LegWrokout from "./Workout/LegWrokout";
import Shoulder from "./Workout/Shoulder";
import BackWorkout from "./Workout/BackWorkout";
import BicepsWorkout from "./Workout/BicepsWorkout";
import ChestWorkout from "./Workout/ChestWorkout";
import TricepsWorkout from "./Workout/TricepsWorkout";
import AbsWorkout from "./Workout/AbsWorkout";
import ForearmsWorkout from "./Workout/ForearmsWorkout";

function Feed() {
  const [selectedWorkout, setSelectedWorkout] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderWorkoutPage = () => {
    switch (selectedWorkout) {
      case "leg": return <LegWrokout />;
      case "shoulder": return <Shoulder />;
      case "back": return <BackWorkout />;
      case "bicep": return <BicepsWorkout />;
      case "chest": return <ChestWorkout />;
      case "triceps": return <TricepsWorkout />;
      case "abs": return <AbsWorkout />;
      case "forearms": return <ForearmsWorkout />;
      default: return <Posts />;
    }
  };

  return (
    <div>
      <Headermo onSendClick={() => setIsSidebarOpen(true)} />

      <Stories />

      {/* DESKTOP horizontal scroll list */}
      <div className="desktop-workout-list">
        <WorkoutList
          activeWorkout={selectedWorkout}
          onSelect={setSelectedWorkout}
        />
      </div>

      {/* MOBILE SIDEBAR */}
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>
          ✖
        </button>

        <WorkoutList
          activeWorkout={selectedWorkout}
          onSelect={(w) => {
            setSelectedWorkout(w);
            setIsSidebarOpen(false);
          }}
        />
      </div>

      {renderWorkoutPage()}
      <Footermo />
    </div>
  );
}

export default Feed;
