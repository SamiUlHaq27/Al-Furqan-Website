import { useState } from "react";
import type { CommentType } from "../utils";

export function CommentItem({ comment }: { comment: CommentType }) {
  // Local state to track if THIS specific comment has its replies open
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className="flex gap-4">
      {/* Avatar */}
      <div className="shrink-0">
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold text-sm">
          {comment.author.charAt(0)}
        </div>
      </div>

      {/* Comment Content */}
      <div className="grow">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-semibold text-gray-900 dark:text-white">
            {comment.author}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              comment.role === "Agreed"
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : comment.role === "Disagreed"
                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
            }`}
          >
            {comment.role}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-500 ml-auto">
            {comment.timeAgo}
          </span>
        </div>

        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-3">
          {comment.content}
        </p>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 mt-3 mb-4">
          {/* Upvote / Downvote */}
          <div className="flex items-center gap-1 bg-gray-50 dark:bg-[#2a2a2a] rounded-lg p-1 border border-gray-200 dark:border-gray-700">
            <button
              className="p-1 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Upvote"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>
            <span className="px-1 text-gray-700 dark:text-gray-300">
              {comment.upvotes - comment.downvotes}
            </span>
            <button
              className="p-1 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Downvote"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          {/* Reply */}
          <button className="flex items-center gap-1 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
              />
            </svg>
            Reply
          </button>

          {/* TOGGLE REPLIES BUTTON */}
          {comment.replies && comment.replies.length > 0 && (
            <button
              onClick={() => setShowReplies(!showReplies)}
              className="flex items-center gap-1 text-yellow-600 dark:text-yellow-500 hover:text-yellow-700 dark:hover:text-yellow-400 font-semibold transition-colors"
            >
              <svg
                className={`w-4 h-4 transform transition-transform ${showReplies ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
              {showReplies
                ? "Hide replies"
                : `View ${comment.replies.length} replies`}
            </button>
          )}

          {/* Flag Irrelevant */}
          <button className="flex items-center gap-1 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Mark Irrelevant
          </button>

          {/* Flag Fake */}
          <button className="flex items-center gap-1 hover:text-red-600 dark:hover:text-red-500 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            Mark Fake
          </button>
        </div>

        {/* NESTED REPLIES CONTAINER */}
        {showReplies && comment.replies && (
          <div className="mt-4 pl-6 border-l-2 border-gray-200 dark:border-gray-800 space-y-6">
            {comment.replies.map((reply) => (
              // This is the magic part: The component calls itself!
              <CommentItem key={reply.id} comment={reply} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
