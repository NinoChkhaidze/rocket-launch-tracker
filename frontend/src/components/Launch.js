/*
Nino (Nintsi) Chkhaidze
October 30, 2026
Phase 4
IT302, 001 Section
nc582@njit.edu
*/
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";

import LaunchesDataService from "../service/launchesDataService";

function Launch() {
  const { id } = useParams();
  const [launch, setLaunch] = useState(null);

  useEffect(() => {
    LaunchesDataService.get(id)
      .then((response) => {
        setLaunch(response.data);
      })
      .catch((error) => {
        console.error("Error retrieving launch:", error);
      });
  }, [id]);

  if (!launch) {
    return <p>Loading launch...</p>;
  }

  return (
    <Container>
      <Card className="my-4">
        <Card.Body>
          <Card.Title>{launch.name}</Card.Title>
          <Card.Text>
            Status: {launch.status?.name || "Unknown"}
          </Card.Text>
          <Card.Text>
            Mission: {launch.mission?.name || "Unknown"}
          </Card.Text>
          <Card.Text>
            Rocket: {launch.rocket?.configuration?.name || "Unknown"}
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Launch;