import { useState } from "react";
import {
  getHabits,
  createHabit,
  deleteHabit,
  completeHabit,
  undoCompletion,
} from "../services/habitService";

function HabitList({ habits, setHabits }) {
  const [error, setError] = useState("");
  const [habitName, setHabitName] = useState("");

  const addHabitHandler = async (e) => {
    e.preventDefault();

    try {
      await createHabit(habitName);
      setHabitName("");

      const data = await getHabits();
      setHabits(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteHabitHandler = async (id) => {
    try {
      await deleteHabit(id);
      const data = await getHabits();
      setHabits(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const completionHandler = async (habit) => {
    const today = new Date().toISOString().split("T")[0];

    try {
      if (habit.completions.includes(today)) {
        await undoCompletion(habit._id, today);
      } else {
        await completeHabit(habit._id, today);
      }

      const data = await getHabits();
      setHabits(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="habit-list">
      <h2 className="habit-list-heading">Habit List</h2>

      {error && <p className="habit-error">{error}</p>}

      {habits.length === 0 ? (
        <p className="empty-habits">No habits added yet.</p>
      ) : (
        <ul className="habit-items">
          {habits.map((habit) => (
            <li key={habit._id} className="habit-item">
              <button
                className={`complete-button ${
                  habit.completions.includes(
                    new Date().toISOString().split("T")[0],
                  )
                    ? "completed"
                    : ""
                }`}
                onClick={() => completionHandler(habit)}
              >
                {habit.completions.includes(
                  new Date().toISOString().split("T")[0],
                )
                  ? "✖"
                  : "✓"}
              </button>

              <span className="habit-name">{habit.name}</span>

              <button
                className="delete-button"
                onClick={() => deleteHabitHandler(habit._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={addHabitHandler} className="add-habit-form">
        <input
          type="text"
          name="name"
          id="name"
          className="habit-input"
          placeholder="New habit"
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
        />

        <button type="submit" className="add-habit-button">
          +
        </button>
      </form>
    </div>
  );
}

export default HabitList;
