import { useState } from "react";

function CreatePost({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      author: "You",
      date: new Date().toLocaleDateString(),
      likes: 0,
    };

    addPost(newPost);
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow-md mb-6 border-l-4 border-green-500"
    >
      {/* Header */}
      <h3 className="text-lg font-bold text-green-600 mb-1">
        ✍️ Share a Hustle Idea
      </h3>
      <p className="text-xs text-gray-500 mb-4">
        Inspire others in the HustleHub KE community
      </p>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Enter post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-3 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      {/* Content Input */}
      <textarea
        placeholder="What hustle are you sharing today?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 mb-4 border rounded-md text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      {/* Button */}
      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-md transition-all"
      >
        🚀 Post Hustle
      </button>
    </form>
  );
}

export default CreatePost;