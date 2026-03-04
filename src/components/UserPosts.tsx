import { useEffect, useState } from "react";
import { fetchUserPosts } from "../api/userApi";
import type { UserPost } from "../types";

type UserPostsProps = {
  userId: number;
};

export function UserPosts({ userId }: UserPostsProps) {
  const [posts, setPosts] = useState<UserPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setPosts([]);

    fetchUserPosts(userId).then((data) => {
      setPosts(data);
      setIsLoading(false);
    });
  }, [userId]);

  if (isLoading) return <div className="loading-block">⏳ Loading posts...</div>;

  return (
    <ul className="posts-list">
      {posts.map((post) => (
        <li key={post.id} className="post-item">
          <span className="post-title">{post.title}</span>
          <span className="post-likes">❤️ {post.likes}</span>
        </li>
      ))}
    </ul>
  );
}
