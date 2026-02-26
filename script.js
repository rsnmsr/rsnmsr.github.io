// Build timeline from DOM education entries and wire interactions
(function buildTimelineFromDOM(){
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = '';
  const eduItems = Array.from(document.querySelectorAll('#education-list .edu-item'));

  // helper to extract end year from a range like "2015 - 2019"
  const parseEndYear = (el) => {
    const r = (el.dataset.range || '').toString();
    const m = r.match(/(\d{4})\s*$/);
    if (m) return parseInt(m[1], 10);
    const parts = r.split('-').map(s=>s.trim()).filter(Boolean);
    return parts.length ? parseInt(parts[parts.length-1],10) || 0 : 0;
  };

  // sort descending by end year (most recent first)
  eduItems.sort((a,b)=> parseEndYear(b) - parseEndYear(a));

  eduItems.forEach((el, idx) => {
    const inst = el.dataset.institution || '';
    const degree = el.dataset.degree || '';
    const range = el.dataset.range || '';
    const grade = el.dataset.grade || '';

    const entry = document.createElement('div');
    entry.className = 'timeline-entry';

    const dot = document.createElement('div');
    dot.className = 'timeline-dot' + (idx === 0 ? ' active' : '');
    dot.tabIndex = 0;

    const text = document.createElement('div');
    text.className = 'timeline-text';
    text.innerHTML = `<strong>${degree}</strong><div class="muted">${inst} • ${range}</div>${grade ? `<div>${grade}</div>` : ''}`;

    dot.addEventListener('click', () => {
      document.querySelectorAll('.timeline-dot').forEach(d=>d.classList.remove('active'));
      dot.classList.add('active');
      el.scrollIntoView({behavior:'smooth', block:'center'});
    });

    entry.appendChild(dot);
    entry.appendChild(text);
    timeline.appendChild(entry);
  });
})();

// Display contact email; do not auto-open mail client from the form
const displayEmail = 'rkm191185@gmail.com';
const statusEl = document.getElementById('contact-status');
if (statusEl) statusEl.innerHTML = `Contact: <a href="mailto:${encodeURIComponent(displayEmail)}">${displayEmail}</a>`;

// No form inputs in the static contact section; contact address is displayed in the DOM.
