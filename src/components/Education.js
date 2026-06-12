import React from "react";

const Education = (props) => {
    
    return (
        <section>
            <h2>Education</h2>
            <ul>
                {props.courses.map((course) => (
                    <li key={course.courseName}>
                        <strong>{course.courseName}:</strong> {course.result}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Education;