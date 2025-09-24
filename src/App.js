import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

function Home() {
  return (
    <div>
      <h2>Welcome to the Home Page</h2>
      <p>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          Go to React Docs
        </a>
      </p>
      <p>
        <a href="/files/guide.pdf" target="_blank">Download Guide (PDF)</a>
      </p>
      {/* Anchor link */}
      <p>
        <a href="#section1">Jump to Section 1</a>
      </p>

      {/* Target Section */}
      <div style={{ marginTop: "200px" }} id="section1">
        <h3>Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
