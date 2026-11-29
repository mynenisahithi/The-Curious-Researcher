 
function About() {
  return (
    <section className="page-content">

      {/* About the publication */}
      <p className="eyebrow">OUR STORY</p>

      <h1>About The Curious Researcher</h1>

      <p>
        The Curious Researcher is a space for curiosity,
        exploration and knowledge. It brings together ideas
        from technology, artificial intelligence, science
        and history.
      </p>

      <p>
        Through articles, research explorations and thoughtful
        discussions, this platform aims to make knowledge
        accessible and encourage people to keep asking questions.
      </p>

      {/* Mission */}
      <div className="paper-card">
        <h2>Our Mission</h2>

        <p>
          To explore meaningful questions, understand complex
          ideas and share knowledge through research,
          learning and evidence-based writing.
        </p>

        <h2>Our Philosophy</h2>

        <p>
          Question thoughtfully. Investigate carefully.
          Learn continuously. Discover through curiosity.
        </p>
      </div>
      <br></br>
      {/* About the creator */}
      <div className="founder-profile">

        <p className="eyebrow"><h3> ABOUT THE CREATOR </h3></p>

        <h2>Sahithi Myneni</h2>

        <h3>Curious Learner & Research Enthusiast</h3>

        <p className="founder-bio">
          I am a curious learner interested in technology,
          science and research. I enjoy exploring ideas,
          asking questions, learning from different sources
          and sharing what I discover.
        </p>

        <div className="founder-details">

          <p>
            <strong>Education:</strong> B.Tech CSE
          </p>

          <p>
            <strong>Interests:</strong> Artificial Intelligence,
            Technology, Science and History
          </p>

        </div>

        {/* Social profiles */}
        <div className="social-links">

          <a
            href="https://www.linkedin.com/in/sahithi-myneni-49400434a"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/mynenisahithi"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </section>
  )
}

export default About
