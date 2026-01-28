import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaTasks, FaUsers, FaChartLine } from 'react-icons/fa';

export default function Features() {
  const features = [
    {
      icon: FaTasks,
      title: 'Task Tracking',
      description: 'Organize tasks with priorities and deadlines.',
    },
    {
      icon: FaUsers,
      title: 'Collaboration',
      description: 'Share boards and assign tasks to team members.',
    },
    {
      icon: FaChartLine,
      title: 'Analytics',
      description: 'Track progress with reports and insights.',
    },
  ];

  return (
    <section className="features-section py-5">
      <Container className="py-4">
        <h2 className="text-center display-5 fw-bold mb-2">Key Features</h2>
        <p className="text-center text-body-secondary mb-5">Everything you need to stay on top of your work.</p>
        <Row xs={1} md={3} className="g-4">
          {features.map(({ icon: Icon, title, description }) => (
            <Col key={title}>
              <Card className="h-100 border-0 shadow-sm feature-card">
                <Card.Body className="text-center py-4 px-4">
                  <div className="icon-wrapper mb-3 mx-auto rounded-circle d-flex align-items-center justify-content-center">
                    <Icon size={28} className="text-primary" />
                  </div>
                  <Card.Title className="h5 fw-bold">{title}</Card.Title>
                  <Card.Text className="text-body-secondary mb-0">{description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
