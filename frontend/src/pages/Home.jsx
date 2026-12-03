import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getHabits } from "../services/habitService";
import HabitList from "../components/HabitList";
import Calendar from "../components/Calendar";

function Home({ user, error }) {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const data = await getHabits();
        setHabits(data);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      setLoading(true);
      fetchHabits();
    } else {
      setLoading(false);
    }
  }, [user]);

  return (
    <div className="home-container">
      <div className="home-card">
        {error && <p className="error-message">{error}</p>}

        {user ? (
          <div>
            <h1 className="welcome-heading">Welcome back, {user.username}!</h1>
            <p className="user-email">Email: {user.email}</p>

            {loading ? (
              <p>Loading habits...</p>
            ) : (
              <div className="inner-content">
                <HabitList habits={habits} setHabits={setHabits} />
                <Calendar habits={habits} />
              </div>
            )}
          </div>
        ) : (
          <div>
            <h1 className="welcome-heading">Welcome! You are not logged in.</h1>
            <p className="welcome-message">Please log in or register.</p>
            <div className="auth-links">
              <Link className="auth-link" to="/login">
                Login
              </Link>
              <Link className="auth-link" to="/register">
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
