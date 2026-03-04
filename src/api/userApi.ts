import type { UserPost, UserProfileData } from "../types";
import { CHALLENGE_FLAGS } from "../config/challengeFlags";

// --- API simulation (do not modify!) ---
export function fetchUserProfile(userId: number): Promise<UserProfileData> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (CHALLENGE_FLAGS.forceProfileError) {
        reject(new Error("Forced profile API error (challenge flag)"));
        return;
      }

      if (userId === 99) {
        reject(new Error("User not found"));
        return;
      }
      resolve({
        id: userId,
        bio: "I love writing clean code and drinking coffee ☕",
        location: "San Francisco, CA",
        followers: Math.floor(Math.random() * 5000) + 100
      });
    }, 1200);
  });
}

export function fetchUserPosts(_userId: number): Promise<UserPost[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (CHALLENGE_FLAGS.forcePostsError) {
        reject(new Error("Forced posts API error (challenge flag)"));
        return;
      }

      resolve([
        { id: 1, title: "Why I switched to TypeScript", likes: 142 },
        { id: 2, title: "10 CSS Grid tricks you should know", likes: 98 },
        { id: 3, title: "My first open-source contribution", likes: 311 }
      ]);
    }, 1800);
  });
}
// ----------------------------------------
