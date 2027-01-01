/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import LaunchesDataService from "../service/launchesDataService";

const AddComment = ({ user }) => {
  const location = useLocation();
  const current = location.state?.currentComment;
  const editing = Boolean(current);

  const [comment, setComment] = useState(current?.text || "");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { id } = useParams();

  const saveComment = (event) => {
    event.preventDefault();
    if (comment.trim() === "") {
      setError("Comment cannot be empty.");
      return;
    }
    setSaving(true);
    setError("");

    const request = editing
      ? LaunchesDataService.updateComment({ commentId: current._id, text: comment, userId: user.id })
      : LaunchesDataService.createComment({
          launchId: id,
          text: comment,
          username: user.name,
          userId: user.id,
        });

    request
      .then(() => setSubmitted(true))
      .catch((e) => {
        console.error(e);
        setError("Could not save your comment. Please try again.");
      })
      .finally(() => setSaving(false));
  };

  const back = <Link to={"/launches/" + id}>Back to launch</Link>;

  return (
    <main className="container page">
      <div className="form-card">
        {!user ? (
          <>
            <h1>Log in to comment</h1>
            <p><Link to="/login">Log in</Link> first, then open the launch again.</p>
            {back}
          </>
        ) : submitted ? (
          <div role="status">
            <h1>Comment submitted</h1>
            {back}
          </div>
        ) : (
          <form onSubmit={saveComment} noValidate>
            <h1>{editing ? "Edit" : "Add"} comment</h1>
            <label htmlFor="comment">Your comment</label>
            <textarea
              id="comment"
              rows={4}
              required
              value={comment}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "comment-error" : undefined}
              onChange={(e) => {
                setComment(e.target.value);
                setError("");
              }}
            />
            {error && <p id="comment-error" className="form-error" role="alert">{error}</p>}
            <button type="submit" className="button" disabled={saving}>
              {saving ? "Saving…" : "Submit"}
            </button>
            {back}
          </form>
        )}
      </div>
    </main>
  );
};

export default AddComment;
