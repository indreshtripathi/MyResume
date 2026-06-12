import React from "react";

const Skills = (props) => {
    const skills = props.skills || [];
    return (
        <section>
            <h2>Skills</h2>
            <ul className="skills">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
        </section>
    );
}

export default Skills;