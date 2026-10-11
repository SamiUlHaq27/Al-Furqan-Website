"use client";

import { useState, useCallback } from "react";
import type { CommentType } from "../../utils";
import { PostCommentForm } from "../../forms";

export function CommentItem({ comment }: { comment: CommentType }) {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);

  const toggleReplyForm = useCallback(() => {
    setShowReplyForm((prev) => !prev);
  }, []);

  return (
    <div>
      <div className="flex gap-4">
        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-surface-hover flex items-center justify-center text-secondary font-bold text-sm">
            {comment.author.charAt(0)}
          </div>
        </div>

        <div className="grow">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-semibold text-primary">
              {comment.author}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                comment.role === "Agreed"
                  ? "bg-success-soft text-success"
                  : comment.role === "Disagreed"
                    ? "bg-danger-soft text-danger"
                    : "bg-surface-hover text-secondary"
              }`}
            >
              {comment.role}
            </span>
            <span className="text-xs text-secondary ml-auto">
              {comment.timeAgo}
            </span>
          </div>

          <p className="text-secondary text-sm leading-relaxed mb-3">
            {comment.content}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-secondary mt-3 mb-4">
            <div className="flex items-center gap-1 bg-base rounded-lg p-1 border border-subtle">
              <button
                className="p-1 hover:text-success hover:bg-surface-hover rounded transition-colors"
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
              <span className="px-1 text-primary">
                {comment.up_votes - comment.down_votes}
              </span>
              <button
                className="p-1 hover:text-danger hover:bg-surface-hover rounded transition-colors"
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

            {/* NEW: Toggle Reply Form onClick */}
            <button
              type="button"
              onClick={toggleReplyForm}
              className={`flex items-center gap-1 transition-colors ${showReplyForm ? "text-accent" : "hover:text-accent"}`}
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
                  d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                />
              </svg>
              Reply
            </button>

            {comment.replies && comment.replies.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1 text-accent hover:text-accent-hover font-semibold transition-colors"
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

            <div className="h-4 w-px bg-subtle hidden sm:block"></div>

            <button className="flex items-center gap-1 hover:text-primary transition-colors">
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
              Flag Irrelevant
            </button>
          </div>
        </div>
      </div>

      {showReplyForm && (
        <PostCommentForm
          onCancel={() => setShowReplyForm(false)}
          submitText="Post Reply"
        />
      )}

      {showReplies && comment.replies && (
        <div className="mt-4 space-y-6 border-t border-b border-black rounded-2xl dark:border-white pt-2 pb-2">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
}
