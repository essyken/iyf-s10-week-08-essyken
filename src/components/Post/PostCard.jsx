function PostCard({ post, deletePost, toggleLike }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
      <h4>{post.title}</h4>
      <p>{post.content}</p>
      <small>
        By {post.author} | {post.date}
      </small>
      <br />
      <button onClick={() => toggleLike(post.id)}>
        👍 {post.likes}
      </button>
      <button onClick={() => deletePost(post.id)}>
        🗑 Delete
      </button>
    </div>
  );
}

export default PostCard;