import React from 'react';
import './App.css';
import Objective from './components/Objective';
import Skills from './components/Skills.js';
import Education from './components/Education';
import Projects from './components/Projects';
import Experience from './components/Experience';
import resumeData from './resumeData';

function App() {

  return (
    <div className="App">
      <header>
        <h1>
          {resumeData.info.name}
        </h1>
        <div aria-label="contact and actions">
          {resumeData.info.Mobile && resumeData.info.Mobile[0] && (
            <a className="icon-link" href={`tel:${resumeData.info.Mobile[0]}`} title="Phone">📞 {resumeData.info.Mobile[0]}</a>
          )}
          {resumeData.info.email && (
            <a className="icon-link" href={`mailto:${resumeData.info.email}`} title="Email">✉️ {resumeData.info.email}</a>
          )}
          {resumeData.info.linkedInURI && (
            <a className="icon-link" href={resumeData.info.linkedInURI} target="_blank" rel="noopener noreferrer" title="LinkedIn">🔗 LinkedIn</a>
          )}
        </div>
      </header>

      <main>
        <Objective objective={resumeData.objective} />
        <Skills skills={resumeData.skills} />
        <Projects projects={resumeData.projects} />
        <Experience roles={resumeData.roles} />
        <Education courses={resumeData.courses} />
      </main>

    </div>
  );
}

export default App;
