"use client";

import { useId, useState } from "react";

export function PostCommentForm({
  onCancel,
  submitText = "Post Argument",
}: {
  onCancel?: () => void;
  submitText?: string;
}) {
  const [stance, setStance] = useState<string>("");
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const uploadId = useId();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <form
      className="bg-base border border-subtle rounded-xl p-6 mb-6 animate-fade-in"
      onSubmit={(e) => {
        e.preventDefault(); /* Handle submit logic here */
      }}
    >
      <div className="mb-5">
        <label className="block text-sm font-semibold text-primary mb-3">
          Select Your Stance <span className="text-danger">*</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {["Agreed", "Neutral", "Disagreed"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStance(option)}
              className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${
                stance === option
                  ? option === "Agreed"
                    ? "bg-success-soft border-success text-success"
                    : option === "Disagreed"
                      ? "bg-danger-soft border-danger text-danger"
                      : "bg-surface-hover border-subtle text-primary"
                  : "bg-surface border-subtle text-secondary hover:border-accent"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-primary mb-2">
          Your Argument <span className="text-danger">*</span>
        </label>
        <textarea
          rows={3}
          placeholder="State your case and provide supporting context..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-subtle bg-surface text-primary focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none resize-y"
          required
        />
      </div>

      {/* File Attachments */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-3">
          <label
            htmlFor={`evidence-upload-${uploadId}`}
            className="cursor-pointer inline-flex items-center px-4 py-2 bg-surface border border-subtle rounded-lg text-sm font-medium text-secondary hover:bg-surface-hover transition-colors shadow-sm"
          >
            <svg
              className="w-4 h-4 mr-2 text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
            Attach Evidence
          </label>
          <input
            id={`evidence-upload-${uploadId}`}
            type="file"
            multiple
            className="sr-only"
            onChange={handleFileChange}
          />
          <span className="text-xs text-secondary">
            Audio, Video, or Images allowed
          </span>
        </div>

        {files.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 bg-surface-hover rounded-md text-xs font-medium text-primary"
              >
                <span className="truncate max-w-37.5">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-secondary hover:text-danger"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-subtle">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-sm font-medium text-secondary hover:bg-surface-hover rounded-lg transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={!stance || !content.trim()}
          className="px-6 py-2.5 button1 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}
