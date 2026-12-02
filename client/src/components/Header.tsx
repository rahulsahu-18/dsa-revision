
import { BookOpen, Plus } from "lucide-react";

interface HeaderProps {
  onAdd: () => void;
}

export default function Header({ onAdd }: HeaderProps) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <BookOpen size={22} />
        </div>
        <div>
          <h2>Revision-DSA</h2>
          <span>Smart Revision Tracker</span>
        </div>
      </div>

      <button className="primary-btn" onClick={onAdd}>
        <Plus size={18} />
        Add Problem
      </button>
    </header>
  );
}
