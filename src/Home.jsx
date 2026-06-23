import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [editingSection, setEditingSection] = useState("");

  const [about, setAbout] = useState(
    "Enthusiastic and technology-driven individual with a strong interest in Cyber Security, Cloud Computing and IT Infrastructure."
  );

  const [internships, setInternships] = useState(`
Codec Technologies - Cloud Intern | Jun 2025 - Aug 2025
Acmegarde Pvt. Ltd. - Cyber Security Intern | Jun 2024 - Aug 2024
Cyber Vidhyapeet - Research Intern | Jun 2023 - Aug 2023
`);

  const [education, setEducation] = useState(
    "B.Tech in Computer Science (Cyber Security) | 2022 - 2026"
  );

  const [skills, setSkills] = useState(
    "AWS, EC2, IAM, S3, Lambda, RDS, Linux, Docker, MongoDB, React, Node.js"
  );

  const [projects, setProjects] = useState(`
Cloud Based File Storage System
Metasploit Framework Lab
Student Result Processing System
AI Chat Assistant
`);

  const [tools, setTools] = useState(`
AWS
Git
 `);

  const [certifications, setCertifications] = useState(`
Certified AWS Cloud Practitioner
Intro to Cyber Security
`);

  const [blogs, setBlogs] = useState(`
My First Blog Post
Learning AWS
`);

  useEffect(() => {
  axios.get("http://localhost:5000/api/content")
    .then((res) => {
      const data = res.data;

      data.forEach((item) => {
        if (item.section === "about") setAbout(item.value);
        if (item.section === "education") setEducation(item.value);
        if (item.section === "skills") setSkills(item.value);
        if (item.section === "internships") setInternships(item.value);
        if (item.section === "projects") setProjects(item.value);
        if (item.section === "tools") setTools(item.value);
        if (item.section === "certifications") setCertifications(item.value);
        if (item.section === "blogs") setBlogs(item.value);
      });
    });
}, []);

useEffect(() => {
  axios
    .get("http://localhost:5000/api/resume/latest")
    .then((res) => {
      setResumeUrl(
        `http://localhost:5000/${res.data.filePath.replace(/\\/g, "/")}`
      );
    })
    .catch((err) => console.log(err));
}, []);

const saveContent = async (section, value) => {
  try {
    await axios.put(
      `http://localhost:5000/api/content/${section}`,
      { value }
    );

    alert(`${section} saved successfully`);

    setEditingSection("");
  } catch (error) {
    console.log(error);
  }
};

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", {
        name,
        email,
        message,
      });

      alert("Message Sent Successfully");

      setName("");
      setEmail("");
      setMessage("");
    } catch {
      alert("Failed To Send Message");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">

        {/* HERO */}
        <section className="hero">
          <img src="/IMG_20230328_130945.jpg" className="profile-img" />
          <h1>Om Ashok Sonone</h1>
          <h3>Cyber Security | Cloud Computing | AWS</h3>
        </section>

        {/* RESUME */}
        <section className="card">
          <h2>Resume</h2>

          <a href={resumeUrl} target="_blank" rel="noreferrer">
            <button>Download Resume</button>
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="card">
          <div className="section-header">
            <h2>About Me</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "about" ? "" : "about")
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "about" ? (
            <>
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />

              <button onClick={() => saveContent("about", about)}>
                Save
              </button>
            </>
          ) : (
            <p>{about}</p>
          )}
        </section>

        {/* EDUCATION */}
        <section id="education" className="card">
          <div className="section-header">
            <h2>Education</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "education" ? "" : "education")
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "education" ? (
            <>
              <textarea
                value={education}
                onChange={(e) => setEducation(e.target.value)}
              />

              <button onClick={() => saveContent("education", education)}>
                Save
              </button>
            </>
          ) : (
            <p>{education}</p>
          )}
        </section>

        <section id="skills" className="card">
          <div className="section-header">
            <h2>Skills</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "skills" ? "" : "skills")
              }
            >
              ✏ Edit
            </button>
          </div>
          {editingSection === "skills" ? (
            <>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />

              <button onClick={() => saveContent("skills", skills)}>
                Save
              </button>
            </>
          ) : (
            <p>{skills}</p>
          )}
        </section>

        {/* INTERNSHIPS */}
        <section className="card">
          <div className="section-header">
            <h2>Internships</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(
                  editingSection === "internships" ? "" : "internships"
                )
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "internships" ? (
            <textarea
              value={internships}
              onChange={(e) => setInternships(e.target.value)}
            />
          ) : (
            <>
              <button onClick={() => saveContent("internships", internships)}>
                Save
              </button>

              <div className="grid-box">
                {internships.split("\n").map(
                  (item, i) =>
                    item.trim() && (
                      <div className="info-box" key={i}>
                        <p>{item}</p>
                      </div>
                    )
                )}
              </div>
            </>
          )}
        </section>

        {/* PROJECTS */}
        <section id="projects" className="card">
          <div className="section-header">
            <h2>Projects</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "projects" ? "" : "projects")
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "projects" ? (
            <>
              <textarea
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
              />
              <button onClick={() => saveContent("projects", projects)}>
                Save
              </button>
            </>
          ) : (
            <div className="grid-box">
              {projects.split("\n").map(
                (item, i) =>
                  item.trim() && (
                    <div className="info-box" key={i}>
                      <p>{item}</p>
                    </div>
                  )
              )}
            </div>
          )}
        </section>

        {/* TOOLS */}
        <section className="card">
          <div className="section-header">
            <h2>Tools & Technologies</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "tools" ? "" : "tools")
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "tools" ? (
            <textarea
              value={tools}
              onChange={(e) => setTools(e.target.value)}
            />
          ) : (
            <>
              <button onClick={() => saveContent("tools", tools)}>
                Save
              </button>
              <div className="grid-box">
                {tools.split("\n").map(
                  (item, i) =>
                    item.trim() && (
                      <div className="info-box" key={i}>
                        <p>{item}</p>
                      </div>
                    )
                )}
              </div>
            </>
          )}
        </section>

        {/* CERTIFICATIONS */}
        <section className="card">
          <div className="section-header">
            <h2>Certifications</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(
                  editingSection === "certifications" ? "" : "certifications"
                )
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "certifications" ? (
            <textarea
              value={certifications}
              onChange={(e) => setCertifications(e.target.value)}
            />
          ) : (
            <>
              <button
                onClick={() =>
                  saveContent("certifications", certifications)
                }
              >
                Save
              </button>
              <div className="grid-box">
                {certifications.split("\n").map(
                  (item, i) =>
                    item.trim() && (
                      <div className="info-box" key={i}>
                        <p>{item}</p>
                      </div>
                    )
                )}
              </div>
            </>
          )}
        </section>

        {/* BLOGS */}
        <section className="card">
          <div className="section-header">
            <h2>Blogs</h2>

            <button
              className="edit-btn"
              onClick={() =>
                setEditingSection(editingSection === "blogs" ? "" : "blogs")
              }
            >
              ✏ Edit
            </button>
          </div>

          {editingSection === "blogs" ? (
            <textarea
              value={blogs}
              onChange={(e) => setBlogs(e.target.value)}
            />
          ) : (
            <>
              <button onClick={() => saveContent("blogs", blogs)}>
                Save
              </button>
              <div className="grid-box">
                {blogs.split("\n").map(
                  (item, i) =>
                    item.trim() && (
                      <div className="info-box" key={i}>
                        <p>{item}</p>
                      </div>
                    )
                )}
              </div>
            </>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact" className="card">
          <h2>Contact Me</h2>

          <form onSubmit={sendMessage}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
            />
            <button type="submit">Send</button>
          </form>
        </section>

      </div>
    </>
  );
}

export default Home;