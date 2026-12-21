(() => {
  'use strict';
  const card = document.getElementById('studentDashboardCard');
  if (!card) return;
  const content = card.querySelector(':scope > div.overflow-y-auto');
  if (!content) return;
  const shortcuts = [
    ['Inbox','Updates and requests','fa-bell',() => openStudentPersonalUpdates()],
    ['Campus Hub','Calendar and campus services','fa-compass',() => openStudentCampusHub()],
    ['Timetable','Classes and rooms','fa-calendar-days',() => jump('studentScheduleList')],
    ['Assignments','Deadlines and submissions','fa-clipboard-list',() => { openStudentCampusHub(); requestAnimationFrame(() => jump('studentAssignmentList')); }],
    ['Skill Learner','Career learning and peers','fa-lightbulb',() => openStudentSkillLearner(),() => !document.getElementById('studentSkillLearnerButton')?.classList.contains('hidden')],
    ['Escape Room','Chess, Sudoku and games','fa-door-open',() => window.openCampusEscapeRoom?.()],
    ['Fees','Payment options','fa-credit-card',() => jump('feePaymentSection')],
    ['Digital ID','Your portal identity','fa-id-card',() => openStudentDigitalId()],
    ['ClassBot','Study questions','fa-comments',() => toggleStudentChat()]
  ];
  function jump(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'});
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  }
  const panel = document.createElement('section');
  panel.className = 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm';
  panel.setAttribute('aria-label','Student workspace shortcuts');
  const heading = document.createElement('h4');
  heading.className = 'text-base font-extrabold text-slate-900'; heading.textContent = 'Your workspace';
  const hint = document.createElement('p');
  hint.className = 'mt-1 text-xs text-slate-600'; hint.textContent = 'Jump straight to the service you need.';
  const grid = document.createElement('div');
  grid.className = 'mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4';
  for (const [name, description, icon, action, visible] of shortcuts) {
    const button = document.createElement('button'); button.type = 'button';
    button.className = 'flex min-h-16 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600';
    const symbol = document.createElement('i'); symbol.className = 'fa-solid ' + icon + ' text-blue-800'; symbol.setAttribute('aria-hidden','true');
    const copy = document.createElement('span');
    const title = document.createElement('strong'); title.className = 'block text-xs text-slate-900'; title.textContent = name;
    const detail = document.createElement('span'); detail.className = 'mt-0.5 block text-[10px] text-slate-600'; detail.textContent = description;
    copy.append(title,detail); button.append(symbol,copy); button.addEventListener('click',action);
    if (visible) {
      const sync = () => { button.hidden = !visible(); };
      sync(); new MutationObserver(sync).observe(document.getElementById('studentSkillLearnerButton'),{attributes:true,attributeFilter:['class']});
    }
    grid.append(button);
  }
  panel.append(heading,hint,grid); content.prepend(panel);
  const institutes = document.getElementById('trustInstitutes');
  const instituteGrid = document.getElementById('trustInstituteCardGrid');
  if (institutes && instituteGrid) {
    const search = document.createElement('input');
    search.type = 'search'; search.placeholder = 'Search institutes or study areas';
    search.setAttribute('aria-label','Search institutes');
    search.className = 'mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
    const result = document.createElement('p'); result.className = 'mt-1 text-xs text-slate-600'; result.setAttribute('aria-live','polite');
    institutes.querySelector('#trustInstituteFilters')?.before(search,result);
    function filterSearch() {
      const query = search.value.trim().toLowerCase();
      const cards = [...instituteGrid.querySelectorAll('.institute-card')];
      let matches = 0;
      cards.forEach(item => {
        const match = !query || item.textContent.toLowerCase().includes(query);
        item.classList.toggle('search-excluded', !match);
        item.inert = !match;
        if (match && !item.hidden && item.style.display !== 'none') matches++;
      });
      result.textContent = query ? `${matches} matching institute${matches === 1 ? '' : 's'}` : '';
    }
    search.addEventListener('input',filterSearch);
    const style = document.createElement('style'); style.textContent = '#trustInstituteCardGrid .search-excluded, [aria-label="Student workspace shortcuts"] button[hidden]{display:none!important}'; document.head.append(style);
    institutes.querySelector('#trustInstituteFilters')?.addEventListener('click',() => { search.value=''; filterSearch(); });
    new MutationObserver(filterSearch).observe(instituteGrid,{childList:true});
  }
  const college = document.getElementById('collegeContent');
  const hero = college?.querySelector('header');
  if (hero) {
    const dock = document.createElement('nav');
    dock.setAttribute('aria-label','College quick access');
    dock.className = 'college-quick-access flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2';
    const links = [
      ['Portals',() => openPortalModal()],['Overview',() => jump('overview')],['Programs',() => jump('details')],
      ['Campus map',() => openCampusMapPage()],['Events',() => openCampusEventInbox()]
    ];
    for (const [label,action] of links) {
      const button = document.createElement('button'); button.type='button'; button.textContent=label;
      button.className='shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100';
      button.addEventListener('click',action); dock.append(button);
    }
    hero.before(dock);
  }
})();
