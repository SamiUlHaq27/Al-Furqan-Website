"use client";

import { useState, Fragment } from "react";
import type { CommentType, TimelineEventType } from "@/utils";
import { PostCommentForm } from "@/forms";
import { CommentItem } from "@/components";

const DUMMY_DEBATE = {
  id: "debate-1",
  title: "Standardizing Weighted Voting for the Truth Ledger",
  category: "Civics & Policy",
  startedAt: "2025-06-12",
  participants: 65,
  status: "Active",
  aiSummary:
    "The core consensus favors implementing weighted voting, with the majority agreeing that it prevents spam. However, a vocal minority raises concerns about potential elitism if weights are tied solely to historical reputation. The neutral participants suggest a hybrid approach: capping maximum voting power to maintain democratic balance.",
  stats: {
    agreed: 45,
    neutral: 12,
    disagreed: 8,
    total: 65,
  },
  events: [
    {
      id: "evt-1",
      date: "June 2025",
      title: "Initial Concept",
      description: "Proposal submitted for evidence-backed argument weighting.",
      colorBg: "bg-emerald-500",
      colorText: "text-emerald-500",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path
            fillRule="evenodd"
            d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      id: "evt-2",
      date: "August 2025",
      title: "CivicPulse Integration",
      description: "Testing API hooks with local municipal data sets.",
      colorBg: "bg-red-500",
      colorText: "text-red-500",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      id: "evt-3",
      date: "October 2025",
      title: "Beta Launch",
      description: "Opened platform to initial cohort of 500 reviewers.",
      colorBg: "bg-purple-600",
      colorText: "text-purple-600",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      id: "evt-3",
      date: "October 2025",
      title: "Beta Launch",
      description: "Opened platform to initial cohort of 500 reviewers.",
      colorBg: "bg-purple-600",
      colorText: "text-purple-600",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      id: "evt-3",
      date: "October 2025",
      title: "Beta Launch",
      description: "Opened platform to initial cohort of 500 reviewers.",
      colorBg: "bg-purple-600",
      colorText: "text-purple-600",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      id: "evt-3",
      date: "October 2025",
      title: "Beta Launch",
      description: "Opened platform to initial cohort of 500 reviewers.",
      colorBg: "bg-purple-600",
      colorText: "text-purple-600",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ] as TimelineEventType[],
  comments: [
    {
      id: "c1",
      author: "Sarah Jenkins",
      role: "Agreed",
      content:
        "If we don't weight the votes based on evidence quality, the ledger will just become another popularity contest. We need a mathematical barrier against bot farms.",
      timeAgo: "2 hours ago",
      up_votes: 45,
      down_votes: 3,
    },
    {
      id: "c2",
      author: "Marcus Vance",
      role: "Disagreed",
      content:
        "Weighted voting inherently creates an oligarchy of early adopters. The 'Truth Ledger' should rely on peer review consensus, not just a score multiplier.",
      timeAgo: "5 hours ago",
      up_votes: 28,
      down_votes: 12,
      replies: [
        {
          id: "r1",
          author: "Elena Rodriguez",
          role: "Neutral",
          content:
            "Could we implement a decaying weight system? Your reputation gives you a boost, but that boost fades if you don't consistently provide verified sources.",
          timeAgo: "4 hours ago",
          up_votes: 15,
          down_votes: 1,
          replies: [
            {
              id: "r1",
              author: "Elena Rodriguez",
              role: "Neutral",
              content:
                "Could we implement a decaying weight system? Your reputation gives you a boost, but that boost fades if you don't consistently provide verified sources.",
              timeAgo: "4 hours ago",
              up_votes: 15,
              down_votes: 1,
              replies: [
                {
                  id: "r1",
                  author: "Elena Rodriguez",
                  role: "Neutral",
                  content:
                    "Could we implement a decaying weight system? Your reputation gives you a boost, but that boost fades if you don't consistently provide verified sources.",
                  timeAgo: "4 hours ago",
                  up_votes: 15,
                  down_votes: 1,
                },
              ],
            },
          ],
        },
      ],
    },
  ] as CommentType[],
};

export default function DebateDetailsPage() {
  const debate = DUMMY_DEBATE;
  const [showCommentForm, setShowCommentForm] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto animate-fade-in p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          {/* Timeline Card */}
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors duration-300">
            {/* Header */}
            <div className="mb-12">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {debate.title}
              </h1>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Started on{" "}
                {new Date(debate.startedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
            </div>

            {/* Horizontal Timeline */}
            <div className="w-full overflow-x-auto py-8 hide-scrollbar">
              <div className="relative w-max px-12 min-w-full">
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-300 dark:bg-gray-700 rounded-full z-0"></div>

                <div className="grid grid-rows-[1fr_auto_1fr] grid-flow-col auto-cols-50 relative z-10">
                  {debate.events.map((event, index) => {
                    const isTop = index % 2 === 0;
                    return (
                      <Fragment key={index}>
                        <div className="flex flex-col justify-end items-center text-center px-2 pb-6">
                          {isTop && (
                            <>
                              <h3
                                className={`text-xl font-bold mb-1 ${event.colorText}`}
                              >
                                {event.date}
                              </h3>
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                                {event.title}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed max-w-40">
                                {event.description}
                              </p>
                            </>
                          )}
                        </div>
                        <div className="flex justify-center items-center">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white dark:border-[#1a1a1a] transition-transform hover:scale-110 cursor-pointer ${event.colorBg}`}
                          >
                            {event.icon}
                          </div>
                        </div>
                        <div className="flex flex-col justify-start items-center text-center px-2 pt-6">
                          {!isTop && (
                            <>
                              <h3
                                className={`text-xl font-bold mb-1 ${event.colorText}`}
                              >
                                {event.date}
                              </h3>
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                                {event.title}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed max-w-40">
                                {event.description}
                              </p>
                            </>
                          )}
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Discussion Section */}
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors duration-300">
            <div className="flex items-center justify-between mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Discussion ({debate.comments.length})
              </h3>
              <button
                onClick={() => setShowCommentForm(!showCommentForm)}
                className={`text-sm font-bold px-4 py-2 rounded-lg transition-colors ${
                  showCommentForm
                    ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-500 dark:hover:bg-yellow-900/40"
                }`}
              >
                {showCommentForm ? "Close Form" : "+ Add Argument"}
              </button>
            </div>

            {showCommentForm && (
              <PostCommentForm onCancel={() => setShowCommentForm(false)} />
            )}

            {/* The Existing Comment List */}
            <div className="space-y-8">
              {debate.comments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Sidebar Card 1: AI Summary */}
          <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl border border-yellow-200 dark:border-yellow-900/30 p-6 relative">
            <div className="absolute -top-3 left-6 px-2 bg-yellow-100 dark:bg-yellow-900/50 border border-yellow-200 dark:border-yellow-700 rounded text-xs font-bold text-yellow-800 dark:text-yellow-400 flex items-center">
              <svg
                className="w-3 h-3 mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                />
              </svg>
              AI Summary
            </div>
            <p className="text-gray-800 dark:text-gray-300 text-sm leading-relaxed mt-2">
              {debate.aiSummary}
            </p>
          </div>

          {/* Sidebar Card 2: Community Stances */}
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 border-b border-gray-200 dark:border-gray-800 pb-2">
              Current Stances
            </h3>

            <div className="space-y-4">
              {/* Agree Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-green-700 dark:text-green-500">
                    Agreed
                  </span>
                  <span className="text-gray-500">
                    {debate.stats.agreed} users
                  </span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                    style={{
                      width: `${(debate.stats.agreed / debate.stats.total) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Neutral Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-gray-700 dark:text-gray-400">
                    Needs Revision
                  </span>
                  <span className="text-gray-500">
                    {debate.stats.neutral} users
                  </span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-gray-400 h-2 rounded-full transition-all duration-1000"
                    style={{
                      width: `${(debate.stats.neutral / debate.stats.total) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Disagree Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-red-700 dark:text-red-500">
                    Disagreed
                  </span>
                  <span className="text-gray-500">
                    {debate.stats.disagreed} users
                  </span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-1000"
                    style={{
                      width: `${(debate.stats.disagreed / debate.stats.total) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Card 3: Meta Details */}
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 border-b border-gray-200 dark:border-gray-800 pb-2">
              Details
            </h3>

            <ul className="space-y-3 text-sm">
              <li className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400">Status</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full font-medium text-xs">
                  {debate.status}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  Total Participants
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {debate.stats.total}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  Category
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {debate.category}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  Events Logged
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {debate.events.length}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
