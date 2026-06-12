import React from "react";

const Roles = (props) => {
    const r = props.role || {};
    return (
        <article>
            <h3>{r.title} — {r.company}</h3>
            <p><em>{r.tenure}</em></p>
            <p>{r.responsibility}</p>
        </article>
    );
}

export default Roles;