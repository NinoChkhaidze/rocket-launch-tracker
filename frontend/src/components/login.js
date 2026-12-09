/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom";
import Alert from 'react-bootstrap/Alert';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

function Login({ login }) {
  const [name, setName] = useState("")
  const [id, setId] = useState("")
  const [user, setUser] = useState(null);
  useEffect(() => {
    login(user);
  }, [login, user]);

  const onChangeName = e => {
    const name = e.target.value
    setName(name);
  }
const onChangeId = e => {
    const id = e.target.value
    setId(id);
  }
  const handleSubmit = () => {
    setUser({ name: name, id: id })
  }
  return (
    <div>
      {user == null ? (
        <Container>
        <Row className="justify-content-center">
        <Col md={6} lg={4}>
        <Card className="mt-5 shadow-sm">
        <Card.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
             value={name}
          onChange={onChangeName}
        />
          </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>ID</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter id"
          value={id}
          onChange={onChangeId}
        />
      </Form.Group>
      <Button variant="primary" onClick={handleSubmit} className="w-100" size="lg">
        Submit
      </Button>
   </Form>
        </Card.Body>
        </Card>
        </Col>
        </Row>
        </Container>
      ) : (
        <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="mt-5 shadow-sm">
              <Card.Body>
                <Card.Title>Signed in as {name}</Card.Title>
                <Card.Text>You can now add comments to launches.</Card.Text>
                <Button as={Link} to="/launches" variant="primary">View launches</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        </Container>
      )}
    </div>
  )
}

export default Login;
