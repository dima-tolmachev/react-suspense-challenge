import { useEffect, useState } from "react";
import { fetchUserProfile } from "../api/userApi";
import type { UserProfileData } from "../types";

type UserProfileProps = {
  userId: number;
};

export function UserProfile({ userId }: UserProfileProps) {
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    setProfile(null);

    fetchUserProfile(userId)
      .then(setProfile)
      .catch((err: unknown) => {
        if (err instanceof Error) {
          setError(err);
        } else {
          setError(new Error("Unknown error"));
        }
      })
      .finally(() => setIsLoading(false));
  }, [userId]);

  if (isLoading) return <div className="loading-block">⏳ Loading profile...</div>;
  if (error) return <div className="error-block">❌ Error: {error.message}</div>;

  return (
    <div className="profile-card">
      <p className="bio">{profile?.bio}</p>
      <div className="meta">
        <span>📍 {profile?.location}</span>
        <span>👥 {profile?.followers} followers</span>
      </div>
    </div>
  );
}
