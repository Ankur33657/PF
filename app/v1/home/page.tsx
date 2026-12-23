
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Plus,
  MoreHorizontal,
} from "lucide-react";

const initialPosts = [
  {
    id: 1,
    name: "Rahul Sharma",
    username: "rahul_dev",
    avatar: "https://i.pravatar.cc/150?img=12",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    caption: "Working on something exciting! Building my next big project. 🚀",
    likes: 124,
    comments: 18,
    liked: false,
  },
  {
    id: 2,
    name: "Priya Verma",
    username: "priya_codes",
    avatar: "https://i.pravatar.cc/150?img=47",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    caption: "A little progress every day adds up to big results. 💻✨",
    likes: 89,
    comments: 12,
    liked: false,
  },
  {
    id: 3,
    name: "Aman Gupta",
    username: "aman_builds",
    avatar: "https://i.pravatar.cc/150?img=11",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    caption: "Teamwork makes the dream work! Another productive day.",
    likes: 256,
    comments: 32,
    liked: false,
  },
];

const HomePage = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [showCreate, setShowCreate] = useState(false);
  const [caption, setCaption] = useState("");

  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  };

  const createPost = () => {
    if (!caption.trim()) return;

    setPosts((prev) => [
      {
        id: Date.now(),
        name: "You",
        username: "your_username",
        avatar: "https://i.pravatar.cc/150?img=68",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
        caption,
        likes: 0,
        comments: 0,
        liked: false,
      },
      ...prev,
    ]);

    setCaption("");
    setShowCreate(false);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Posts Feed */}
      {posts.map((post) => (
        <article
          key={post.id}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          {/* Post Header */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <img
                src={post.avatar}
                alt={post.name}
                className="size-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold">{post.name}</p>
                <p className="text-xs text-muted-foreground">
                  @{post.username} · 2h ago
                </p>
              </div>
            </div>

            <button className="rounded-full p-2 hover:bg-muted">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Post Image */}
          <img
            src={post.image}
            alt="Post"
            className="aspect-square w-full object-cover"
          />

          {/* Actions */}
          <div className="flex items-center justify-between px-4 pt-3">
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleLike(post.id)}
                aria-label="Like post"
                className={post.liked ? "text-red-500" : "hover:text-red-500"}
              >
                <Heart
                  size={25}
                  fill={post.liked ? "currentColor" : "none"}
                />
              </button>

              <button aria-label="Comment" className="hover:text-primary">
                <MessageCircle size={25} />
              </button>

              <button aria-label="Share" className="hover:text-primary">
                <Send size={24} />
              </button>
            </div>

            <button aria-label="Bookmark post" className="hover:text-primary">
              <Bookmark size={24} />
            </button>
          </div>

          {/* Caption */}
          <div className="space-y-2 px-4 pb-4 pt-3">
            <p className="text-sm font-semibold">
              {post.likes.toLocaleString()} likes
            </p>

            <p className="text-sm">
              <span className="mr-2 font-semibold">{post.username}</span>
              {post.caption}
            </p>

            <button className="text-sm text-muted-foreground hover:text-foreground">
              View all {post.comments} comments
            </button>

            <p className="text-[11px] uppercase text-muted-foreground">
              2 hours ago
            </p>
          </div>
        </article>
      ))}
    </div>
  );
};

export default HomePage;
