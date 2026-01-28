import { useRouteError, Link } from 'react-router-dom';
import { Container, Button, Card } from 'react-bootstrap';

export default function ErrorPage() {
  const error = useRouteError();
  const status = error?.status ?? error?.statusCode;
  const is404 = status === 404;

  return (
    <Container className="py-5">
      <Card className="border-0 shadow-sm">
        <Card.Body className="text-center py-5">
          <h1 className="display-4 fw-bold text-danger">Something went wrong</h1>
          <p className="lead text-body-secondary">
            {is404 ? 'Page not found.' : 'An unexpected error occurred.'}
          </p>
          <p className="text-muted small">
            You can improve UX by using a custom <code>ErrorBoundary</code> or{' '}
            <code>errorElement</code> on your routes.
          </p>
          <Button as={Link} to="/" variant="primary">
            Go to Home
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
