import logo from "./assets/logo.png";
import "./App.css";

const nodes = [
  { x: 80, y: 115 }, { x: 145, y: 65 },
  { x: 235, y: 48 }, { x: 325, y: 85 },
  { x: 380, y: 165 }, { x: 350, y: 255 },
  { x: 285, y: 330 }, { x: 190, y: 355 },
  { x: 105, y: 305 }, { x: 55, y: 220 },
  { x: 150, y: 155 }, { x: 250, y: 125 },
  { x: 295, y: 215 }, { x: 205, y: 275 },
  { x: 115, y: 230 },
];

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [4, 5], [5, 6], [6, 7], [7, 8],
  [8, 9], [9, 0], [0, 10], [1, 10],
  [1, 11], [2, 11], [3, 11], [3, 12],
  [4, 12], [5, 12], [5, 13], [6, 13],
  [7, 13], [8, 14], [9, 14], [10, 14],
  [10, 11], [11, 12], [12, 13], [13, 14],
];

function AINetwork() {
  return (
    <div className="ai-network" aria-hidden="true">
      <div className="network-glow" />

      <div className="energy-ring ring-one" />
      <div className="energy-ring ring-two" />

      <div className="particle-orbit particle-orbit-one">
        <span className="particle" />
      </div>

      <div className="particle-orbit particle-orbit-two">
        <span className="particle" />
      </div>

      <div className="particle-orbit particle-orbit-three">
        <span className="particle" />
      </div>

      <div className="network-sphere">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="orbit orbit-four" />

        <svg
          className="neural-network"
          viewBox="0 0 440 440"
          fill="none"
        >
          {connections.map(([a, b], index) => (
            <line
              key={`line-${index}`}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="#d45de8"
              strokeWidth="1.2"
              opacity="0.55"
            />
          ))}

          {nodes.map((node, index) => (
            <circle
              key={`node-${index}`}
              cx={node.x}
              cy={node.y}
              r={index % 3 === 0 ? 5 : 3}
              fill={index % 2 === 0 ? "#e879f9" : "#c4b5fd"}
              className="neural-node"
              style={{ animationDelay: `${index * 0.2}s` }}
            />
          ))}
        </svg>

        <div className="network-core">AI</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand">
          <img
            src={logo}
            alt="AI With You"
            className="navbar-logo"
          />
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#careers">Careers</a>
          <a href="#about">About Us</a>
          <a href="#business">Business</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="demo-btn">
          Book a Demo
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <img
              src={logo}
              alt="AI With You"
              className="hero-logo"
            />

            <div className="hero-tag">
              <span className="status-dot" />
              AI TECHNOLOGY COMPANY
            </div>

            <h1 className="hero-title">
              Building the Future
              <span className="gradient-text">
                with Intelligent Technology
              </span>
            </h1>

            <p className="hero-description">
              We build intelligent AI-powered solutions
              that simplify complex workflows, transform
              education, and empower the next generation
              of innovators.
            </p>

            <div className="hero-actions">
              <a href="#products" className="primary-btn">
                Explore Products →
              </a>

              <a href="#contact" className="secondary-btn">
                Book a Demo
              </a>
            </div>
          </div>

          <AINetwork />
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <span className="section-tag">OUR PRODUCTS</span>
            <h2>Intelligent Solutions</h2>
            <p>
              Discover our AI-powered products designed
              for developers and learners.
            </p>
          </div>

          <div className="product-grid">
            <article className="product-card">
              <div className="product-icon">G</div>
              <h3>Gito</h3>
              <p>
                An AI-powered developer assistant for
                repository setup, project understanding,
                and execution.
              </p>
              <a href="#contact" className="product-link">
                Enquire About Gito →
              </a>
            </article>

            <article className="product-card">
              <div className="product-icon">S</div>
              <h3>Studio</h3>
              <p>
                An intelligent education platform for
                animated learning videos, quizzes, and
                personalized learning support.
              </p>
              <a href="#contact" className="product-link">
                Enquire About Studio →
              </a>
            </article>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <span className="section-tag">ABOUT US</span>
            <h2>About AI With You</h2>
            <p>
              We are an AI technology company focused
              on building practical, innovative, and
              accessible intelligent solutions.
            </p>
          </div>
        </section>

        <section className="about-section" id="business">
          <div className="section-heading">
            <span className="section-tag">BUSINESS</span>
            <h2>Business Partnerships</h2>
            <p>
              Collaborate with us on AI solutions
              and business automation.
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-heading">
            <span className="section-tag">CONTACT US</span>
            <h2>Let's Connect</h2>
            <p>
              Interested in our AI solutions?
              Connect with us to explore a demo
              or discuss a collaboration.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <h3>AI With You</h3>
        <p>
          © {new Date().getFullYear()} AI With You.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;