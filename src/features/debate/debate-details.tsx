import { useParams, useSearchParams, NavLink } from "react-router-dom";
import { useEffect } from "react";
import type { CommentType, DebateDetailsType } from "../../utils";
import { CommentItem } from "../../components";

const DEBATE_DATA: DebateDetailsType = {
  id: "debate-1",
  title: "Standardizing Weighted Voting for the Truth Ledger",
  startedAt: "2025-06-12",
  totalParticipants: 15,
  stats: {
    agreed: 8,
    neutral: 5,
    disagreed: 2,
  },
  aiSummary:
    "The core consensus favors implementing weighted voting, with the majority (8 participants) agreeing that it prevents spam. However, a vocal minority raises concerns about potential elitism if weights are tied solely to historical reputation. The neutral participants suggest a hybrid approach: capping maximum voting power to maintain democratic balance.",
  comments: [
    {
      id: "c1",
      author: "Sarah Jenkins",
      role: "Agreed",
      content:
        "If we don't weight the votes based on evidence quality, the ledger will just become another popularity contest. We need a mathematical barrier against bot farms.",
      timeAgo: "2 hours ago",
      upvotes: 45,
      downvotes: 3,
      replies: [
        {
          id: "r1",
          author: "Sarah Jenkins",
          role: "Agreed",
          content:
            "That's a fair point, but without it, how do we prevent Sybil attacks where one person creates 100 accounts to sway the consensus?",
          timeAgo: "4 hours ago",
          upvotes: 15,
          downvotes: 2,
        },
        {
          id: "r2",
          author: "Marcus Vance",
          role: "Disagreed",
          content:
            "We could tie accounts to verified civic IDs instead of basing it on a reputation grind.",
          timeAgo: "3 hours ago",
          upvotes: 9,
          downvotes: 4,
        },
      ],
    },
    {
      id: "c2",
      author: "Marcus Vance",
      role: "Disagreed",
      content:
        "Weighted voting inherently creates an oligarchy of early adopters. The 'Truth Ledger' should rely on peer review consensus, not just a score multiplier.",
      timeAgo: "5 hours ago",
      upvotes: 28,
      downvotes: 12,
      replies: [
        {
          id: "r1",
          author: "Sarah Jenkins",
          role: "Agreed",
          content:
            "That's a fair point, but without it, how do we prevent Sybil attacks where one person creates 100 accounts to sway the consensus?",
          timeAgo: "4 hours ago",
          upvotes: 15,
          downvotes: 2,
        },
        {
          id: "r2",
          author: "Marcus Vance",
          role: "Disagreed",
          content:
            "We could tie accounts to verified civic IDs instead of basing it on a reputation grind.",
          timeAgo: "3 hours ago",
          upvotes: 9,
          downvotes: 4,
        },
      ],
    },
    {
      id: "c3",
      author: "Elena Rodriguez",
      role: "Neutral",
      content:
        "Could we implement a decaying weight system? Your reputation gives you a boost, but that boost fades if you don't consistently provide verified sources.",
      timeAgo: "1 day ago",
      upvotes: 89,
      downvotes: 1,
      replies: [
        {
          id: "r1",
          author: "Sarah Jenkins",
          role: "Agreed",
          content:
            "That's a fair point, but without it, how do we prevent Sybil attacks where one person creates 100 accounts to sway the consensus?",
          timeAgo: "4 hours ago",
          upvotes: 15,
          downvotes: 2,
        },
        {
          id: "r2",
          author: "Marcus Vance",
          role: "Disagreed",
          content:
            "We could tie accounts to verified civic IDs instead of basing it on a reputation grind.",
          timeAgo: "3 hours ago",
          upvotes: 9,
          downvotes: 4,
        },
      ],
    },
  ] as CommentType[],
};

export function DebateDetail() {
  const { titleSlug } = useParams();

  const [searchParams] = useSearchParams();
  const debateId = searchParams.get("id");

  useEffect(() => {
    console.log("Fetching data for Debate ID:", debateId);
    console.log("URL Title Slug is:", titleSlug);
  }, [titleSlug, debateId]);

  if (!debateId) return <div>Invalid Debate ID</div>;

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in">
      {/* Back Button */}
      <div className="mb-6">
        <NavLink
          to="/"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-yellow-500 transition-colors"
        >
          &larr; Back to Timelines
        </NavLink>
      </div>

      <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-2xl border border-gray-200 dark:border-gray-800">
        <h1 className="text-3xl font-bold dark:text-white">
          Currently viewing ID: {debateId}
        </h1>
        <p className="text-gray-500 mt-2">Slug generated: {titleSlug}</p>
      </div>

      <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors duration-300">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
          Discussion ({DEBATE_DATA.comments.length})
        </h3>

        <div className="space-y-8">
          {DEBATE_DATA.comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      </div>
    </div>
  );
}
