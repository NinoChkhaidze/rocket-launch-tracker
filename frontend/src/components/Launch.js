/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import { useParams, Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Image from "react-bootstrap/Image";
import LaunchesDataService from "../service/launchesDataService";

const Launch = (props) => {

  const [launch, setLaunch] = useState({
    id: null,
    name: "",
    comments:[]
  });

  let { id } = useParams();

  const getLaunch = (id) => {
    LaunchesDataService.get(id)
      .then((response) => {
        setLaunch(response.data);
      })
      .catch((error) => {
        console.error("Error retrieving launch:", error);
      });
  };

  useEffect(() => {
    getLaunch(id);
  }, [id]);

  const deleteComment = (commentId, index) => {
    LaunchesDataService.deleteComment(commentId, props.user.id)
    .then((response) => {
      setLaunch((prevState) => {
        prevState.comments.splice(index, 1);
        return {
          ...prevState,
        };
      });
    })
    .catch((e) => {
      console.log(e);
    });
  }

  return (
      <Container className="text-start">

      <Card className="my-4">
  <Card.Header as="h4">{launch.name}</Card.Header>
  <Card.Body>
    <Row>
      <Col md={4}>
      {launch.image && <Image src={launch.image} rounded className="w-100" style={{ height: "340px", objectFit: "cover" }} />}
      </Col>

      <Col md={8}><Row className="mb-2">
      <Col xs={4}><strong>Status</strong></Col>
      <Col xs={8}>{launch.status?.name || "Unknown"}</Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Launch Date:</strong></Col>
      <Col xs={8}>
        {launch.net ? new Date(launch.net).toLocaleString() : "Unknown"}
      </Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Provider:</strong></Col>
      <Col xs={8}>{launch.launch_service_provider?.name || "Unknown"}</Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Rocket:</strong></Col>
      <Col xs={8}>{launch.rocket?.configuration?.name || "Unknown"}</Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Location:</strong></Col>
      <Col xs={8}>{launch.pad?.location?.name || "Unknown"}</Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Orbit:</strong></Col>
      <Col xs={8}>{launch.mission?.orbit?.name || "Unknown"}</Col>
    </Row>

    <Row className="mb-2">
      <Col xs={4}><strong>Mission:</strong></Col>
      <Col xs={8}>{launch.mission?.name || "Unknown"}</Col>
    </Row>

      </Col>
    </Row>

    {launch.mission?.description && (
      <>
        <h6 className="mt-3">About this mission</h6>
        <Card.Text>{launch.mission.description}</Card.Text>
      </>
    )}

    {props.user ? (
      <Button as={Link} to={"/launches/" + id + "/comment"} variant="primary">
        Add Comment
      </Button>
    ) : (
      <p className="mb-0">
        Please <Link to="/login">log in</Link> to add a comment.
      </p>
    )}

  </Card.Body>
  </Card>

  <br></br>
  <h4 className="mt-4 mb-3">Comments</h4>
  <br></br>

      {launch.comments.map((comment, index) => {
        return (
          <Card key={index} className="mb-3 shadow-sm border-0 border-start border-primary border-4 bg-light border-secondary">
            <Card.Body>
              <h6>
                <strong>{comment.username}</strong>
                <span className="text-muted"> commented on </span>
                {new Date(comment.lastModified).toDateString()}
              </h6>

              <p>{comment.text}</p>
              {props.user && props.user.id === comment.userId && (
                <Row className="align-items-center">
                  <Col xs="auto">
                    <Link
                      to={"/launches/" + id + "/comment"}
                      state={{ currentComment: comment }}>
                      Edit
                    </Link>
                  </Col>
                  <Col xs = "auto">
                    <Button
                      variant="link"
                      className="p-0"
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this comment?")) {
                          deleteComment(comment._id, index);
                        }
                      }}
                    >
                      Delete </Button>
                  </Col>
                </Row>
              )}
            </Card.Body>
          </Card>
        );
      })}

    </Container>
  );
}

export default Launch;