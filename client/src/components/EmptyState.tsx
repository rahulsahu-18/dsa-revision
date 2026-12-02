
import { BookOpen } from "lucide-react";

interface Props {
  completed?: boolean;
}

export default function EmptyState({ completed }: Props) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <BookOpen size={32} />
      </div>

      <h3>
        {completed ? "No completed problems yet" : "You're all caught up!"}
      </h3>

      <p>
        {completed
          ? "Your completed problems will appear here."
          : "No problems are due for revision today. Great work!"}
      </p>
    </div>
  );
}
