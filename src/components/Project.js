import React from "react";

const Project = (props) => {
    const p = props.project || {};
    return (
        <article>
            <h3>{p.name}</h3>
            <p><strong>Technology:</strong> {p.technology}</p>
            <p>{p.description}</p>
        </article>
    );
}

export default Project;