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

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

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
  const [error, setError] = useState("")
  let { id } = useParams();

  const onChangeComment = e => {
    const comment = e.target.value
    setComment(comment);
    setError("");
  }

  const saveComment = () => {
    if (comment.trim() === "") {
      setError("Comment cannot be empty.");
      return;
    }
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
    <Container>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
        <Card className="mt-5 shadow-sm">
        <Card.Body>

      {submitted ? (
        <div>
          <h5>Comment submitted successfully</h5>
          <Link to={"/launches/" + id}>
            Back to Launch
          </Link>
        </div>
      ) : (
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>{editing ? "Edit" : "Create"} Comment</Form.Label>
            <Form.Control
              type="text"
              required
              value={comment}
              onChange={onChangeComment}
              isInvalid={error !== ""}
            />
            <Form.Control.Feedback type="invalid">
              {error}
            </Form.Control.Feedback>
          </Form.Group>

          <Button variant="success" onClick={saveComment} className="w-100">
            Submit
          </Button>
        </Form>
      )}
      </Card.Body>
      </Card>
      </Col>
      </Row>
    </Container>
  )
}

export default AddComment;