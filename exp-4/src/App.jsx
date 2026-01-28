import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      {/* pt-5 offsets fixed navbar so content isn't hidden */}
      <main className="flex-grow-1 pt-5">
        <Outlet />
      </main>
      <footer className="bg-dark text-white text-center py-4 mt-auto">
        <Container>
          <p className="mb-0">© 2026 TaskMaster. All rights reserved.</p>
        </Container>
      </footer>
    </div>
  );
}

export default App;
