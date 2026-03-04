import { useState } from "react";
import { UserPicker } from "./components/UserPicker";
import { UserPosts } from "./components/UserPosts";
import { UserProfile } from "./components/UserProfile";
import { USERS } from "./data/users";

/**
 * ============================================================
 * TASK: Refactor this app to use Suspense
 *
 * Right now, loading state is managed manually via:
 *   isLoading, error — tracked separately in each component
 *
 * Your goal:
 *   1. Remove manual isLoading / error state from components
 *   2. Use React.Suspense with a fallback for loading states
 *   3. Use an ErrorBoundary to handle errors
 *   4. Move fetch logic into suspense-compatible data sources
 *
 * Hint: look up "Suspense-compatible data fetching" or
 *       React docs: use(), Suspense, ErrorBoundary
 *       For testing error states, see src/config/challengeFlags.ts
 * ============================================================
 */
export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedUser = USERS.find((user) => user.id === selectedId);

  return (
    <div className="app">
      <h1 className="title">👤 User Profiles</h1>

      <UserPicker users={USERS} selectedId={selectedId} onSelect={setSelectedId} />

      {selectedUser ? (
        <div className="detail-panel">
          <h2 className="section-title">{selectedUser.name}</h2>

          <section>
            <h3 className="subsection-title">About</h3>
            <UserProfile userId={selectedUser.id} />
          </section>

          <section>
            <h3 className="subsection-title">Recent Posts</h3>
            <UserPosts userId={selectedUser.id} />
          </section>
        </div>
      ) : (
        <div className="empty-state">← Select a user to view their profile</div>
      )}
    </div>
  );
}
