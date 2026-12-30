(() => {
  'use strict';
  const host = document.getElementById('trustCampusStories');
  if (!host || document.getElementById('trustDiscovery')) return;
  const root = document.createElement('section');
  root.id = 'trustDiscovery';
  root.setAttribute('aria-label', 'Discover Ilahia Trust');
  host.after(root);
  const keys = ['icet','arts','poly','school','iti','law','pharmacy','kmlps'];
  const node = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  function section(title, description) {
    const box = node('article', '', 'td-section');
    box.append(node('h2', title), node('p', description, 'td-muted'));
    const body = node('div', '', 'td-content');
    box.append(body); root.append(box); return body;
  }
  const spotlight = section('Student spotlight', 'Student achievements and stories from across Ilahia.');
  const moments = section('Campus moments', 'Approved campus photos shared by students.');
  const events = section('Upcoming events', 'Published events across the eight institutes.');
  const achievements = section('Trust achievements', 'Published awards and milestones.');
  const interests = section('Explore by interest', 'Find an institute that matches your interests.');
  const timeline = section('Ilahia through the years', 'A few milestones in the Trust’s educational journey.');
  const empty = (el, message) => el.replaceChildren(node('p', message, 'td-muted'));
  function card(title, detail, image, action) {
    const el = node('div', '', 'td-card');
    if (image && /^(\/assets\/|https:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(image)) {
      const img = node('img'); img.src = image; img.alt = title; img.loading = 'lazy';
      img.onerror = () => img.remove(); el.append(img);
    }
    el.append(node('h3', title || 'Campus update'), node('p', detail || '', 'td-muted'));
    if (action) el.append(action);
    return el;
  }
  const instituteName = key => collegeDatabase[key]?.shortName || '';
  const openInstitute = key => {
    const button = node('button', 'Open ' + instituteName(key));
    button.type = 'button'; button.onclick = () => navigateCollegePage(key); return button;
  };
  const groups = [
    ['Engineering', ['icet','poly']], ['Arts & Management', ['arts']],
    ['Law', ['law']], ['Pharmacy', ['pharmacy']],
    ['Vocational training', ['iti']], ['School education', ['school','kmlps']]
  ];
  const results = node('div', '', 'td-results');
  const tabs = node('div', '', 'td-tabs');
  function selectGroup(index) {
    [...tabs.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    results.replaceChildren(...groups[index][1].filter(key => collegeDatabase[key]).map(key => openInstitute(key)));
  }
  groups.forEach(([label], index) => {
    const button = node('button', label); button.type = 'button'; button.onclick = () => selectGroup(index); tabs.append(button);
  });
  interests.append(tabs, results); selectGroup(0);
  const years = [ ['1992', 'Ilahia Trust established'], ['1995', 'Ilahia College of Arts & Science began'],
    ['2002', 'Ilahia College of Engineering & Technology established'], ['2020', 'Ilahia Polytechnic College established'] ];
  timeline.append(...years.map(([year, title]) => card(year, title)));
  function showNews(items) {
    const list = Array.isArray(items) ? items : [];
    const spotlightItems = list.filter(x => /student|spotlight|project|graduat/i.test([x.type,x.title].join(' ')));
    const awards = list.filter(x => /achievement|award|milestone|placement|result/i.test([x.type,x.title].join(' ')));
    for (const [el, items, message] of [[spotlight, spotlightItems, 'Student stories will appear when published.'], [achievements, awards, 'Awards and milestones will appear when published.']]) {
      if (!items.length) { empty(el, message); continue; }
      el.replaceChildren(...items.slice(0, 4).map(x => card(x.title, [instituteName(x.campusKey),x.details].filter(Boolean).join(' · '), x.posterData)));
    }
  }
  showNews(window.lilyLatestNews);
  // News can be refreshed after the initial page load.
  document.addEventListener('ilahia-public-news-updated', event => showNews(event.detail));
  async function loadPhotos() {
    try {
      const res = await fetch('/api/campus-photo-survey?view=winners');
      if (!res.ok) throw new Error();
      const photos = (await res.json()).winners || [];
      if (!photos.length) { empty(moments, 'Approved student photos will appear here.'); return; }
      moments.replaceChildren(...photos.map(p => card(p.title, [instituteName(p.campusKey),p.caption].filter(Boolean).join(' · '), p.image)));
    } catch (_) { empty(moments, 'Campus photos are temporarily unavailable.'); }
  }
  async function loadEvents() {
    empty(events, 'Loading upcoming events…');
    const responses = await Promise.all(keys.map(async key => {
      try {
        const res = await fetch('/api/public/campus-events?campusKey=' + encodeURIComponent(key));
        if (!res.ok) throw new Error();
        return { key, items: (await res.json()).items || [] };
      } catch (_) { return { key, failed: true, items: [] }; }
    }));
    const today = new Date();
    const date = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
    const upcoming = responses.flatMap(r => r.items.map(item => ({...item, key:r.key})))
      .filter(item => item.date && String(item.date).slice(0,10) >= date)
      .sort((a,b) => String(a.date).localeCompare(String(b.date)));
    if (!upcoming.length) { empty(events, responses.some(r => r.failed) ? 'Some campus calendars are temporarily unavailable.' : 'No upcoming events have been published yet.'); return; }
    events.replaceChildren(...upcoming.slice(0, 8).map(item => card(item.title, [String(item.date).slice(0,10),instituteName(item.key),item.location].filter(Boolean).join(' · '))));
  }
  loadPhotos(); loadEvents();
})();
