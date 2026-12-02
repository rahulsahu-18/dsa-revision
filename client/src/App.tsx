
import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ListTodo,
  RefreshCw,
} from "lucide-react";

import Header from "./components/Header";
import ProblemCard from "./components/ProblemCard";
import AddProblemModal from "./components/AddProblemModal";
import EmptyState from "./components/EmptyState";

import { problemApi } from "./services/problemApi";
import type { Problem } from "./types/problem";

type Tab = "today" | "completed";

export default function App() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [completedProblems, setCompletedProblems] = useState<Problem[]>([]);

  const [tab, setTab] = useState<Tab>("today");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadProblems = useCallback(async () => {
    try {
      setError("");
      const [today, completed] = await Promise.all([
        problemApi.getToday(),
        problemApi.getCompleted(),
      ]);

      setProblems(today);
      setCompletedProblems(completed);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load problems"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProblems();
  }, [loadProblems]);

  const handleAdd = async (data: { title: string; link: string }) => {
    await problemApi.create(data);
    await loadProblems();
  };

  const handleComplete = async (id: string) => {
    try {
      setActionId(id);
      setError("");

      await problemApi.complete(id);
      await loadProblems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setActionId(null);
    }
  };

  const handlePostpone = async (id: string) => {
    try {
      setActionId(id);
      setError("");

      await problemApi.moveToNextDay(id);
      await loadProblems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setActionId(null);
    }
  };

  const visibleProblems =
    tab === "today" ? problems : completedProblems;

  return (
    <div className="app">
      <Header onAdd={() => setShowModal(true)} />

      <main className="container">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR LEARNING DASHBOARD</p>
            <h1>Keep your knowledge fresh.</h1>
            <p className="subtitle">
              Consistency is the key to mastering problem solving.
            </p>
          </div>

          <div className="date-display">
            <CalendarDays size={18} />
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <ListTodo size={21} />
            </div>
            <div>
              <p>Due Today</p>
              <h2>{problems.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <p>Completed</p>
              <h2>{completedProblems.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <RefreshCw size={21} />
            </div>
            <div>
              <p>Total Tracked</p>
              <h2>{problems.length + completedProblems.length}</h2>
            </div>
          </div>
        </section>

        <section className="problems-section">
          <div className="section-heading">
            <div>
              <h2>My Problems</h2>
              <p>Manage your spaced repetition schedule.</p>
            </div>

            <button
              className="refresh-btn"
              onClick={() => {
                setLoading(true);
                loadProblems();
              }}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <div className="tabs">
            <button
              className={tab === "today" ? "tab active-tab" : "tab"}
              onClick={() => setTab("today")}
            >
              Today's Revision
              <span>{problems.length}</span>
            </button>

            <button
              className={tab === "completed" ? "tab active-tab" : "tab"}
              onClick={() => setTab("completed")}
            >
              Completed
              <span>{completedProblems.length}</span>
            </button>
          </div>

          {error && (
            <div className="error-banner">
              {error}
              <button onClick={() => setError("")}>Dismiss</button>
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading your problems...</p>
            </div>
          ) : visibleProblems.length === 0 ? (
            <EmptyState completed={tab === "completed"} />
          ) : (
            <div className="problem-list">
              {visibleProblems.map((problem) => (
                <ProblemCard
                  key={problem._id}
                  problem={problem}
                  completed={tab === "completed"}
                  loading={actionId === problem._id}
                  onComplete={handleComplete}
                  onPostpone={handlePostpone}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {showModal && (
        <AddProblemModal
          onClose={() => setShowModal(false)}
          onSubmit={handleAdd}
        />
      )}

      <footer className="footer">
        Built for consistency. One revision at a time.
      </footer>
    </div>
  );
}
