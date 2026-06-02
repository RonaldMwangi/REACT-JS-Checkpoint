import React from 'react';
import { Fragment } from 'react';
import { Navbar, Container, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <Fragment>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#">React Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="navbar-nav" />
            <Navbar.Collapse id="navbar-nav">
              <Navbar.Text className="ms-auto">
                Welcome to React Bootstrap
              </Navbar.Text>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <h1 className="mb-4 text-center">My Cards</h1>
          <Row>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is the first card in the React Bootstrap application.
                  </Card.Text>
                  <Card.Link href="#">Learn more</Card.Link>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    This is the second card in the React Bootstrap application.
                  </Card.Text>
                  <Card.Link href="#">Learn more</Card.Link>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    This is the third card in the React Bootstrap application.
                  </Card.Text>
                  <Card.Link href="#">Learn more</Card.Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Fragment>
  );
}

export default App;