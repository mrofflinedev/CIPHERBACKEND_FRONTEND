function Courses() {
  return (
    <main className="page-shell">
      <div className="page-intro">
        <p className="eyebrow">Learning pathways</p>
        <h1 className="page-title">Explore our courses</h1>
        <p className="page-description">
          Discover practical learning opportunities designed to build knowledge,
          confidence and skills for the future.
        </p>
      </div>
      <div className="course-grid">
        <article className="course-card">
          <span className="course-tag">Technology</span>
          <h3>Web Development</h3>
          <p>
            Get to know the building blocks of the web, from HTML and CSS to
            JavaScript and modern tools such as React.
          </p>
        </article>
        <article className="course-card">
          <span className="course-tag">Digital skills</span>
          <h3>Cybersecurity</h3>
          <p>
            Explore digital safety, security fundamentals and responsible
            practices for protecting information online.
          </p>
        </article>
        <article className="course-card">
          <span className="course-tag">Technology</span>
          <h3>Mobile app development</h3>
          <p>
            Learn to develop mobile apps . Ehnance your understang on app
            development.
          </p>
        </article>
         <article className="course-card">
          <span className="course-tag">Technology</span>
          <h3>Sotfware Engineering</h3>
          <p>
            Explore ways to be a developer.
            Equip yourself with necesarry skills.
          </p>
        </article>
      </div>
    </main>
  );
}
export default Courses;
