import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            <section className="hero-section py-5">
                <Container>
                    <Row className="align-items-center min-vh-50 py-5">
                        <Col lg={6} className="text-center text-lg-start px-4 px-lg-5 order-2 order-lg-1">
                            <h1 className="display-4 fw-bold mb-3">Boost Your Productivity with TaskMaster</h1>
                            <p className="lead text-body-secondary mb-4">
                                Simple, powerful task management for teams and individuals.
                            </p>
                            <Button as={Link} to="/pricing" variant="primary" size="lg" className="rounded-pill px-4">
                                Sign Up Free
                            </Button>
                        </Col>
                        <Col lg={6} className="order-1 order-lg-2 mb-4 mb-lg-0">
                            <div className="rounded-3 overflow-hidden shadow-sm border bg-light" style={{ aspectRatio: '16/10' }}>
                                <img
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=375&fit=crop"
                                    alt="TaskMaster app dashboard – analytics and task overview"
                                    className="w-100 h-100"
                                    style={{ objectFit: 'cover', display: 'block' }}
                                />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className="why-section py-5 mb-5">
                <Container>
                    <Row className="justify-content-center text-center">
                        <Col lg={8}>
                            <h2 className="display-6 fw-bold mb-3">Why Choose TaskMaster?</h2>
                            <p className="lead text-body-secondary mb-4">
                                Manage your tasks efficiently and collaborate with your team seamlessly.
                            </p>
                            <Button as={Link} to="/features" variant="secondary" size="lg" className="rounded-pill">
                                Learn More
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
}
