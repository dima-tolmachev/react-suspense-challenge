export type User = {
  id: number;
  name: string;
  role: string;
  avatar: string;
};

export type UserProfileData = {
  id: number;
  bio: string;
  location: string;
  followers: number;
};

export type UserPost = {
  id: number;
  title: string;
  likes: number;
};
