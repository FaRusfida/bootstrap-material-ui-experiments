import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Free',
    price: 'Rs:0/mo',
    features: ['Basic tasks', '1 user'],
    variant: 'outline-primary',
    cta: 'Sign Up',
    to: '/',
  },
  {
    name: 'Pro',
    price: 'Rs:999/mo',
    features: ['Unlimited tasks', 'Team collaboration', 'Analytics'],
    variant: 'primary',
    cta: 'Get Pro',
    to: '/',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs:2999/mo',
    features: ['All Pro features', 'Dedicated support', 'Custom solutions'],
    variant: 'success',
    cta: 'Contact Us',
    to: '/contact',
  },
];

export default function Pricing() {
  return (
    <section className="pricing-section py-5">
      <Container className="py-4">
        <h2 className="text-center display-5 fw-bold mb-5">Choose Your Plan</h2>
        <Row xs={1} md={3} className="g-4 justify-content-center">
          {plans.map(({ name, price, features, variant, cta, to, highlight }) => (
            <Col key={name} md={4}>
              <Card
                className={`h-100 border-0 shadow-sm text-center pricing-card ${highlight ? 'border-primary border-2' : ''}`}
              >
                <Card.Header className="bg-white border-0 pt-4">
                  <h4 className="fw-bold mb-0">{name}</h4>
                </Card.Header>
                <Card.Body className="pt-2">
                  <h3 className="fw-bold mb-4">{price}</h3>
                  <ul className="list-unstyled mb-4">
                    {features.map((f) => (
                      <li key={f} className="mb-2 text-body-secondary">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button as={Link} to={to} variant={variant} className="rounded-pill px-4">
                    {cta}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
