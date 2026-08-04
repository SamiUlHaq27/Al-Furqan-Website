import { useId, useState } from "react";

export function CommentForm({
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
      className="bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-6 animate-fade-in"
      onSubmit={(e) => {
        e.preventDefault(); /* Handle submit logic here */
      }}
    >
      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-200 mb-3">
          Select Your Stance <span className="text-red-500">*</span>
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
                    ? "bg-green-100 border-green-500 text-green-700 dark:bg-green-900/30 dark:border-green-500 dark:text-green-400"
                    : option === "Disagreed"
                      ? "bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:border-red-500 dark:text-red-400"
                      : "bg-gray-200 border-gray-500 text-gray-800 dark:bg-gray-700 dark:border-gray-500 dark:text-gray-200"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 dark:bg-[#1a1a1a] dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-600"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-900 dark:text-gray-200 mb-2">
          Your Argument <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={3}
          placeholder="State your case and provide supporting context..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none resize-y"
          required
        />
      </div>

      {/* File Attachments */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-3">
          <label
            htmlFor={`evidence-upload-${uploadId}`}
            className="cursor-pointer inline-flex items-center px-4 py-2 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#222] transition-colors shadow-sm"
          >
            <svg
              className="w-4 h-4 mr-2 text-gray-500"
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
          <span className="text-xs text-gray-500">
            Audio, Video, or Images allowed
          </span>
        </div>

        {files.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-200 dark:bg-gray-800 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                <span className="truncate max-w-37.5">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-gray-500 hover:text-red-500"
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
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={!stance || !content.trim()}
          className="px-6 py-2.5 bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-black font-bold rounded-lg shadow-sm transition-colors"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}
