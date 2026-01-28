import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useState } from 'react';

export default function About() {
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="about-section py-5">
      <Container className="py-4">
        <Row className="g-4">
          <Col lg={6}>
            <h2 className="display-6 fw-bold mb-3">About TaskMaster</h2>
            <p className="lead text-body-secondary">
              Built by Fathimathu Rusfida for productivity enthusiasts in Kerala and beyond. We help
              you manage tasks efficiently.
            </p>
          </Col>
          <Col lg={6}>
            <div className="bg-white rounded-3 shadow-sm p-4">
              <h3 className="h4 fw-bold mb-4">Contact Us</h3>
              {submitted && (
                <div className="alert alert-success py-2" role="alert">
                  Message sent successfully!
                </div>
              )}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    rows={3}
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="rounded-pill px-4">
                  Send
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
