function plainTextFromData(data) {
  const lines = [];
  lines.push(data.info.name);
  if (data.info.currentRole) lines.push(data.info.currentRole);
  if (data.info.Mobile && data.info.Mobile.length) lines.push('Phone: ' + data.info.Mobile.join(', '));
  if (data.info.email) lines.push('Email: ' + data.info.email);
  if (data.info.linkedInURI) lines.push('LinkedIn: ' + data.info.linkedInURI);
  lines.push('\nObjective:');
  if (data.objective) lines.push(data.objective);
  lines.push('\nSkills:');
  if (data.skills && data.skills.length) lines.push(data.skills.join(', '));
  lines.push('\nExperience:');
  if (data.roles && data.roles.length) {
    data.roles.forEach((r) => {
      lines.push(`${r.title} at ${r.company} | ${r.tenure}`);
      if (r.responsibility) lines.push(r.responsibility.replace(/\n/g, ' '));
      lines.push('');
    });
  }
  lines.push('\nProjects:');
  if (data.projects && data.projects.length) {
    data.projects.forEach(p => {
      lines.push(`${p.name} -- ${p.technology}`);
      if (p.description) lines.push(p.description.replace(/\n/g, ' '));
      lines.push('');
    });
  }
  lines.push('\nEducation:');
  if (data.courses && data.courses.length) {
    data.courses.forEach(c => {
      lines.push(`${c.courseName} - ${c.result.replace(/\n/g, ' ')}`);
    });
  }
  return lines.join('\n');
}

export function downloadPlainTextResume(data) {
  const text = plainTextFromData(data);
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.info.name.replace(/\s+/g, '_')}_resume.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function downloadJsonResume(data) {
  // Minimal JSON Resume-like structure
  const jr = {
    basics: {
      name: data.info.name,
      label: data.info.currentRole,
      email: data.info.email,
      phone: (data.info.Mobile && data.info.Mobile[0]) || '',
      url: data.info.linkedInURI || ''
    },
    summary: data.objective,
    skills: (data.skills || []).map(s => ({ name: s, level: '' })),
    work: (data.roles || []).map(r => ({ company: r.company, position: r.title, startDate: r.tenure, summary: r.responsibility })),
    projects: (data.projects || []).map(p => ({ name: p.name, description: p.description, keywords: p.technology })),
    education: (data.courses || []).map(c => ({ institution: c.courseName, area: c.result }))
  };

  const blob = new Blob([JSON.stringify(jr, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.info.name.replace(/\s+/g, '_')}_resume.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
