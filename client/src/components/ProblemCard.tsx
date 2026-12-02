
import {
  Check,
  Clock,
  ExternalLink,
  CalendarDays,
} from "lucide-react";
import type { Problem } from "../types/problem";

interface Props {
  problem: Problem;
  onComplete: (id: string) => void;
  onPostpone: (id: string) => void;
  loading?: boolean;
  completed?: boolean;
}

const intervals = [1, 7, 15, 30, 60];

export default function ProblemCard({
  problem,
  onComplete,
  onPostpone,
  loading = false,
  completed = false,
}: Props) {
  const stage = problem.revisionStage;
  const progress = Math.min(((stage + (completed ? 1 : 0)) / intervals.length) * 100, 100);

  return (
    <article className="problem-card">
      <div className="card-top">
        <div className="problem-info">
          <h3>{problem.title}</h3>

          <a
            href={problem.link}
            target="_blank"
            rel="noopener noreferrer"
            className="problem-link"
          >
            Open Problem <ExternalLink size={14} />
          </a>
        </div>

        <span className={`status ${completed ? "completed" : "active"}`}>
          {completed ? "Completed" : "Active"}
        </span>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>Revision Progress</span>
          <span>{completed ? 5 : stage}/5</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="stage-list">
          {intervals.map((day, index) => (
            <span
              key={day}
              className={index < stage + (completed ? 1 : 0) ? "stage-done" : ""}
            >
              R{index + 1}
            </span>
          ))}
        </div>
      </div>

      <div className="card-bottom">
        <div className="review-date">
          <CalendarDays size={15} />
          {completed
            ? "All revisions finished"
            : `Next review: ${new Date(problem.nextReviewAt).toLocaleDateString()}`}
        </div>

        {!completed && (
          <div className="card-actions">
            <button
              className="secondary-btn"
              disabled={loading}
              onClick={() => onPostpone(problem._id)}
            >
              <Clock size={15} />
              Tomorrow
            </button>

            <button
              className="success-btn"
              disabled={loading}
              onClick={() => onComplete(problem._id)}
            >
              <Check size={16} />
              Reviewed
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
