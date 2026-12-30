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

const companies = [
  "SpaceX",
  "Rocket Lab",
  "China Aerospace Science and Technology Corporation",
  "Arianespace",
  "United Launch Alliance",
  "Russian Federal Space Agency (ROSCOSMOS)",
  "Mitsubishi Heavy Industries",
  "Korea Aerospace Research Institute",
  "HyImpulse",
  "CAS Space",
];

function LaunchesList() {
  const [launches, setLaunches] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    retrieveLaunches();
  }, [page, itemsPerPage]);

  function retrieveLaunches() {
    LaunchesDataService.getAll(page, itemsPerPage)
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
        setSearching(true);
      })
      .catch((error) => {
        console.error("Error searching launches:", error);
      });
  }

  function findByCompany(event) {
    const company = event.target.value;
    setSearchName("");
    if (company === "") {
      showAllLaunches();
      return;
    }
    LaunchesDataService.find(encodeURIComponent(company), "company")
      .then((response) => {
        setLaunches(response.data.launches);
        setSearching(true);
      })
      .catch((error) => {
        console.error("Error filtering by company:", error);
      });
  }

  function showAllLaunches() {
    setSearchName("");
    setSearching(false);
    if (page === 0) {
      retrieveLaunches();
    } else {
      setPage(0);
    }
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

        <Form.Group className="mb-3">
          <Form.Label>Filter by company</Form.Label>
          <Form.Select onChange={findByCompany}>
            <option value="">All companies</option>
            {companies.map((company) => (
              <option key={company} value={company}>{company}</option>
            ))}
          </Form.Select>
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

      {!searching && (
        <div className="d-flex justify-content-center align-items-center gap-3 my-4">
          <Button
            variant="outline-dark"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >Previous
          </Button>

          <span>Page {page + 1}</span>

          <Button
            variant="outline-dark"
            disabled={launches.length < itemsPerPage}
            onClick={() => setPage(page + 1)}
          >Next
          </Button>

          <Form.Select
            style={{ width: "auto" }}
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setPage(0);
            }}
          >
            <option value={3}>3 per page</option>
            <option value={6}>6 per page</option>
            <option value={12}>12 per page</option>
          </Form.Select>
        </div>
      )}
    </Container>
  );

}

export default LaunchesList;