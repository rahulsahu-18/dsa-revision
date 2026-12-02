
import { useState } from "react";
import { X, Plus } from "lucide-react";

interface Props {
  onClose: () => void;
  onSubmit: (data: { title: string; link: string }) => Promise<void>;
}

export default function AddProblemModal({ onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await onSubmit({ title: title.trim(), link: link.trim() });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add problem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Problem</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Problem Title</label>
          <input
            placeholder="e.g. Two Sum"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Problem Link</label>
          <input
            type="url"
            placeholder="https://leetcode.com/problems/..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
            required
          />

          {error && <p className="error-text">{error}</p>}

          <button
            className="primary-btn submit-btn"
            type="submit"
            disabled={loading}
          >
            <Plus size={18} />
            {loading ? "Adding..." : "Add Problem"}
          </button>
        </form>
      </div>
    </div>
  );
}
