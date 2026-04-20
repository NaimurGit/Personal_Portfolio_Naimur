import { useState, useEffect } from 'react'

function About() {
  const [skills, setSkills] = useState([
    { name: 'React', icon: '/images/icons/react.png' },
    { name: 'Node.js', icon: '/images/icons/nodejs.png' },
    { name: 'MongoDB', icon: '/images/icons/mongo.png' },
    { name: 'JavaScript', icon: '/images/icons/js.png' }
  ])

  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <img src="/images/developer.png" alt="About Me" />
          </div>
          <div className="about-text">
            <h3>Software Engineer & MERN Stack Developer</h3>
            <p>
              I am a passionate Software Engineer specializing in the MERN stack
              (MongoDB, Express.js, React, Node.js). With a strong foundation in
              building full-stack web applications, I create scalable and efficient
              solutions that deliver exceptional user experiences.
            </p>
            <p>
              I have experience working on various projects ranging from e-commerce
              platforms to task management applications. My commitment to clean code
              and continuous learning keeps me up-to-date with the latest technologies
              and best practices in web development.
            </p>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <img src={skill.icon} alt={skill.name} />
                  <h4>{skill.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About