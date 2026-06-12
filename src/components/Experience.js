import React from "react";
import Roles from './Roles';

const Experience = (props) => {
    
    return (
        <section>
            <h2>Experience</h2>
            <ul>
                { props.roles.map((role) => <li key={`${role.company}-${role.title}`}> <Roles role={role} /> </li>) }
            </ul>
        </section>
    );
}

export default Experience;