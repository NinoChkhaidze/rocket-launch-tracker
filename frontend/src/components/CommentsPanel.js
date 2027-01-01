import { useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/launches";

function CommentsPanel({ launchId, comments, user, onDelete }) {
  const [error, setError] = useState("");
  const commentPath = `/launches/${launchId}/comment`;

  const remove = (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;
    setError("");
    onDelete(commentId).catch((e) => {
      console.error(e);
      setError("Could not delete the comment. Please try again.");
    });
  };

  return (
    <aside className="panel" aria-labelledby="comments-title">
      <h2 id="comments-title">Comments</h2>

      {user ? (
        <Link to={commentPath} className="button">Add comment</Link>
      ) : (
        <p>Please <Link to="/login">log in</Link> to add a comment.</p>
      )}

      {error && <p className="form-error" role="alert">{error}</p>}
      {comments.length === 0 && <p>No comments yet.</p>}

      <ul className="comments">
        {comments.map((comment) => (
          <li key={comment._id} className="comment">
            <p className="comment__meta">
              <strong>{comment.username}</strong>
              {formatDate(comment.lastModified) && (
                <span className="date">{formatDate(comment.lastModified)}</span>
              )}
            </p>
            <p className="comment__text">{comment.text}</p>
            {user && user.id === comment.userId && (
              <div className="comment__actions">
                <Link to={commentPath} state={{ currentComment: comment }}>Edit</Link>
                <button type="button" className="link-button" onClick={() => remove(comment._id)}>
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default CommentsPanel;
