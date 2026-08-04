import type { ReactNode } from "react";

export type TimelineEventType = {
  id: string;
  date: string;
  title: string;
  description: string;
  colorBg: string;
  colorText: string;
  icon: ReactNode;
};

export type DebateType = {
  id: string;
  title: string;
  startedAt: string;
  imageUrl?: string;
  events: TimelineEventType[];
};

export type DebateDetailsType = {
  id: string;
  title: string;
  startedAt: string;
  totalParticipants: number;
  stats: { [key: string]: number };
  aiSummary: string;
  comments: CommentType[];
};

export type CommentType = {
  id: string;
  author: string;
  role: "Agreed" | "Disagreed" | "Neutral";
  content: string;
  timeAgo: string;
  up_votes: number;
  down_votes: number;
  replies?: CommentType[];
};
