import React from "react";

const CandidateInfo = (props) => {
    const info = props.info || {};
    return (
        <section aria-label="contact-info">
            <p>
                {info.Mobile && info.Mobile.map((number, idx) => (
                    <span key={number}><a href={`tel:${number}`}>{number}</a>{idx < info.Mobile.length - 1 ? ', ' : ''}</span>
                ))}
            </p>
            <p>
                {info.email && <a href={`mailto:${info.email}`}>{info.email}</a>}
            </p>
            <p>
                {info.linkedInURI && <a href={info.linkedInURI} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            </p>
        </section>
    );
}

export default CandidateInfo;