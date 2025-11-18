import "./App.css";
import myPhoto from "./assets/myphoto.jpg";

export default function App() {
  return (
    <div className="container">
      <div className="card">
        <img src={myPhoto} alt="Ananya KR" className="profile-img" />


        <h1 className="name">Ananya K R</h1>
        <h3 className="usn">1RV24CD007</h3>
        <h2 className="branch">CSE - Data Science</h2>
        <h3 className="college">R V College of Engineering</h3>

        <p className="bio">
          I am passionate about technology, problem-solving, and 
          learning. With interests in software development, data science, and
          creative content, I aim to grow while improving
          my skills every day. I also love to sing, paint and play chess.
        </p>

        <h3 className="section-title">Skills</h3>
        <div className="skills">
          <span>Java |</span>
          <span> C |</span>
          <span> Content Creation |</span>
          <span> Singing</span>
        </div>


        <h3 className="section-title">Contact</h3>
        <p className="phone">📞 8660431808</p>

        <div className="buttons">
          <a href="https://github.com/Ananyakr93" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/ananya-k-r-68585b391" target="_blank">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
