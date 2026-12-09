/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

import LaunchesDataService from "../service/launchesDataService";

function LaunchesList() {
  const [launches, setLaunches] = useState([]);
  const [searchName, setSearchName] = useState("");

  useEffect(() => {
    retrieveLaunches();
  }, []);

  function retrieveLaunches() {
    LaunchesDataService.getAll()
      .then((response) => {
        setLaunches(response.data.launches);
      })
      .catch((error) => {
        console.error("Error retrieving launches:", error);
      });
  }
  function onChangeSearchName(event) {
    setSearchName(event.target.value);
  }

  function findByName() {
    LaunchesDataService.find(searchName, "name")
      .then((response) => {
        console.log("Search response:", response.data);
        setLaunches(response.data.launches);
      })
      .catch((error) => {
        console.error("Error searching launches:", error);
      });
  }

  function showAllLaunches() {
    setSearchName("");
    retrieveLaunches();
  }

  return (
    <Container>
      <h1 className="my-4">Launches</h1>

      <Form className="mb-4">
        <Form.Group className="mb-3">
          <Form.Label>Search by launch name</Form.Label>

          <Form.Control
            type="text"
            placeholder="Enter a launch name"
            value={searchName}
            onChange={onChangeSearchName}
          />
        </Form.Group>

        <Button
          variant="success"
          type="button"
          onClick={findByName}
          className="me-2"
        >Search
        </Button>

        <Button
          variant="outline-dark"
          type="button"
          onClick={showAllLaunches}
        >Show All
        </Button>
      </Form>

      <Row className="g-4">
        {launches.map((launch) => (
          <Col md={4} key={launch._id} className="g-4">
            <Card className = "h-100">
              <Card.Img variant="top" src={launch.image} alt={launch.name} style={{ height: "220px", objectFit: "cover" }}/>
              <Card.Body className="d-flex flex-column">
                <Card.Title>{launch.name}</Card.Title>

                <Card.Text>
                  Status: {launch.status?.name || "Unknown"}
                </Card.Text>

                <Card.Text>
                  Mission: {launch.mission?.name || "Unknown"}
                </Card.Text>

                <Link to={`/launches/${launch._id}`} className="mt-auto">
                  View Launch Details
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );

}

export default LaunchesList;