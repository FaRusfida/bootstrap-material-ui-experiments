import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';

export default function NotFound() {
  return (
    <Container className="text-center py-5">
      <div className="py-5">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h2 className="h4 text-body-secondary mb-3">Page not found</h2>
        <p className="text-body-secondary mb-4">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button as={Link} to="/" variant="primary" size="lg">
          Back to Home
        </Button>
      </div>
    </Container>
  );
}
