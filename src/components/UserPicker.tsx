import type { User } from "../types";

type UserPickerProps = {
  users: User[];
  selectedId: number | null;
  onSelect: (userId: number) => void;
};

export function UserPicker({ users, selectedId, onSelect }: UserPickerProps) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <button
          key={user.id}
          className={`user-btn ${selectedId === user.id ? "active" : ""}`}
          onClick={() => onSelect(user.id)}
        >
          <div className="avatar">{user.avatar}</div>
          <div>
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
