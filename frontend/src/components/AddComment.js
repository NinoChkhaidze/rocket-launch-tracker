/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import React, { useState } from 'react'
import LaunchesDataService from '../service/launchesDataService';
import { Link, useParams, useLocation} from "react-router-dom"
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const AddComment = (props) => {
  let editing = false
  let initialCommentState = ""
  const location = useLocation();
  if (location.state && location.state.currentComment) {
    editing = true
    initialCommentState = location.state.currentComment.text
  }

  const [comment, setComment] = useState(initialCommentState)
  const [submitted, setSubmitted] = useState(false)
  let { id } = useParams();

  const onChangeComment = e => {
    const comment = e.target.value
    setComment(comment);
  }

  const saveComment = () => {
    if (editing) {
      var data = {
        commentId: location.state.currentComment._id,
        text: comment,
        userId: props.user.id
      }
      LaunchesDataService.updateComment(data)
        .then(response => {
          setSubmitted(true);
          console.log(response.data)
        })
        .catch(e => {
          console.log(e);
        })
    } else {
      var data = {
        launchId: id,
        text: comment,
        username: props.user.name,
        userId: props.user.id
      }
      LaunchesDataService.createComment(data)
        .then(response => {
          setSubmitted(true)
        })
        .catch(e => {
          console.log(e);
        })
    }
  }

  return (
    <div>
      {submitted ? (
        <div>
          <h5>Comment submitted successfully</h5>
          <Link to={"/launches/" + id}>
            Back to Launch
          </Link>
        </div>
      ) : (
        <Form>
          <Form.Group>
            <Form.Label>{editing ? "Edit" : "Create"} Comment</Form.Label>
            <Form.Control
              type="text"
              required
              value={comment}
              onChange={onChangeComment}
            />
          </Form.Group>

          <Button variant="primary" onClick={saveComment}>
            Submit
          </Button>
        </Form>
      )}
    </div>
  )
}

export default AddComment;