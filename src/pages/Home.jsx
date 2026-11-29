
function Home() {
  return (
    <>
      <section className="hero" id="home">
        <p className="eyebrow">INDEPENDENT RESEARCH & IDEAS</p>

        <h1>
          Curiosity leads to<br />
          <span>discovery.</span>
        </h1>

        <p className="hero-text">
          Exploring technology, science and history through
          research, thoughtful questions and evidence-based ideas.
        </p>

        <div className="hero-actions">
          <a className="primary-btn" href="/articles">
            Explore Articles
          </a>
          <a className="secondary-btn" href="/about">
            Discover Our Mission
          </a>
        </div>

        <div className="hero-note">
          QUESTION. INVESTIGATE. DISCOVER.
        </div>
      </section>

      <section className="intro">
        <p className="eyebrow">WELCOME TO THE CURIOUS RESEARCHER</p>
        <h2>A space for questions, knowledge and discovery.</h2>
        <p>
          Research begins with curiosity. We explore ideas,
          examine evidence and make complex topics easier to understand.
        </p>
      </section>

      <section className="articles">
        <p className="eyebrow">OUR RESEARCH AREAS</p>
        <h2>Explore our topics</h2>

        <div className="topic-grid">
          <article className="topic-card">
            <span>01 / TECHNOLOGY</span>
            <h3>Technology & AI</h3>
            <p>Artificial intelligence, computing and emerging technologies.</p>
          </article>

          <article className="topic-card">
            <span>02 / SCIENCE</span>
            <h3>Science & Discovery</h3>
            <p>Scientific ideas, discoveries and new questions.</p>
          </article>

          <article className="topic-card">
            <span>03 / HISTORY</span>
            <h3>History & Ideas</h3>
            <p>People, events and ideas that shaped our world.</p>
          </article>
        </div>
      </section>
    </>
  )
}

export default Home
