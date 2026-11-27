import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Welcome to ClassCipher</p>
          <h1>Curiosity starts here.</h1>
          <p>
            A supportive school community where students are encouraged to
            discover their strengths and build a bright future.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/courses">Explore our courses</Link>
            <Link className="button button-quiet" to="/contact">Get in touch</Link>
          </div>
        </div>
        <aside className="hero-card" aria-label="Our approach to learning">
          <p className="hero-card-label">Our approach</p>
          <h2>Learn with purpose.</h2>
          <p>
            We bring together thoughtful teaching, practical skills and a
            caring community to help every learner move forward.
          </p>
          <div className="hero-card-rule" />
          <div className="hero-card-foot">
            <span aria-hidden="true">✦</span>
            <span>Knowledge for life</span>
          </div>
        </aside>
      </section>

      <section aria-labelledby="welcome-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A school community</p>
            <h2 id="welcome-heading">A little more than a classroom</h2>
            <p>Good learning grows from connection, confidence and curiosity.</p>
          </div>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">01</span>
            <h3>Supportive learning</h3>
            <p>Encouragement and guidance help every student find their way forward.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">02</span>
            <h3>Skills for tomorrow</h3>
            <p>Build practical knowledge and confidence for an ever-changing world.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">03</span>
            <h3>Stronger together</h3>
            <p>Students, educators and families all play a part in our community.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
export default Home;
