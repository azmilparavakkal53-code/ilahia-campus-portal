(() => {
  'use strict';
  let lastDestination = null;
  let lastQuiz = null;
  let highlightTimer;
  const languageNames = { English:'en', Malayalam:'ml', Arabic:'ar', Hindi:'hi', Tamil:'ta', Kannada:'kn', Telugu:'te' };
  const destinations = [
    ['home', /\b(home|landing page|front page|trust page)\b/i, () => { returnToInstituteLanding(); window.scrollTo({top:0,behavior:'smooth'}); }],
    ['mission and vision', /\b(mission|vision)\b/i, () => { returnToInstituteLanding(); focusSection('trustMissionVision'); }],
    ['leadership', /\b(trust leadership|trust members|leadership)\b/i, () => { returnToInstituteLanding(); showTrustLeadership(); }],
    ['institutions', /\b(institutions|institute list)\b/i, () => { returnToInstituteLanding(); focusSection('trustInstitutes'); }],
    ['courses', /\b(courses|programmes|programs|departments)\b/i, () => focusSection('details')],
    ['campus map', /\b(campus map|directions|campus navigation)\b/i, () => openCampusMapPage()],
    ['course finder', /\b(course finder|find my course|find a course)\b/i, () => window.openCourseFinderForCollege?.()],
    ['Campus Hub', /\b(campus hub|daily briefing|my calendar|study planner)\b/i, () => openStudentCampusHub()],
    ['inbox', /\b(inbox|personal updates|notifications)\b/i, () => openStudentPersonalUpdates()],
    ['Skill Learner', /\b(skill learner|skill map|career roadmap)\b/i, () => openStudentSkillLearner()],
    ['Escape Room', /\b(escape room|sudoku|chess|memory games?)\b/i, () => window.openCampusEscapeRoom?.()],
    ['Campus Café', /\b(mess|canteen|campus caf[eé])\b/i, () => window.openCanteenBookingPanel?.()],
    ['report a problem', /\b(report a problem|bug report|report a bug)\b/i, () => openBugReport()]
  ];
  function focusSection(id) {
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({behavior:'smooth',block:'center'});
    el.classList.add('tara-screen-highlight');
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => el.classList.remove('tara-screen-highlight'), 3000);
    return true;
  }
  const style = document.createElement('style');
  style.textContent = '.tara-screen-highlight{outline:3px solid #f5b942!important;outline-offset:4px;box-shadow:0 0 0 7px #f5b94244!important}';
  document.head.append(style);
  function campusNames() {
    return Object.entries(collegeDatabase).map(([key,campus]) => ({key, name:campus.shortName || campus.name}));
  }
  function findCampus(q) {
    const aliases = {icet:/\b(icet|engineering college)\b/i, arts:/\b(arts college|arts and science)\b/i, poly:/\b(polytechnic|poly college)\b/i, law:/\b(law college|legal studies)\b/i, pharmacy:/\b(pharmacy)\b/i, school:/\b(public school)\b/i, iti:/\b(iti|industrial training institute)\b/i, kmlps:/\b(kmlps|primary school)\b/i};
    return Object.entries(aliases).find(([,pattern]) => pattern.test(q))?.[0] || null;
  }
  function studentReady() {
    return typeof currentSessionRole !== 'undefined' && currentSessionRole === 'student' && !document.getElementById('studentDashboardCard')?.classList.contains('hidden');
  }
  async function openDestination(destination, campus) {
    const needsStudent = ['Campus Hub','inbox','Skill Learner','Escape Room'].includes(destination[0]);
    if (campus && needsStudent && studentReady() && campus !== currentSessionCampusKey) throw new Error('Student session belongs to another institute.');
    if (campus && campus !== currentActiveKey) switchCollegePage(campus);
    if (needsStudent && !studentReady()) {
      openPortalModal(); await showLoginForm('student'); return;
    }
    window.closeLilyConversation?.();
    await destination[2]();
  }
  function briefing() {
    if (!studentReady()) return 'Sign in to your student portal to see your personal daily briefing. I can open the student sign in for you.';
    const today = campusToday();
    const upcoming = (studentClassAssignments || []).filter(a => !a.submitted && a.dueDate >= today).sort((a,b) => a.dueDate.localeCompare(b.dueDate));
    const overdue = (studentClassAssignments || []).filter(a => !a.submitted && a.dueDate < today);
    const events = (campusLifeData.events || []).filter(e => e.date >= today).sort((a,b) => a.date.localeCompare(b.date));
    const tasks = (studentStudyPlanItems || []).filter(t => !t.completed && t.dueDate >= today);
    const day = new Date().getDay() || 7;
    const schedule = (studentTimetableItems || []).filter(item => Number(item.dayOfWeek) === day);
    return `Your portal briefing\n• ${schedule.length} class(es) listed for today\n• ${overdue.length} overdue assignment(s)\n• ${upcoming.length} upcoming assignment(s)${upcoming[0] ? `, next is ${upcoming[0].title} on ${upcoming[0].dueDate}` : ''}\n• ${tasks.length} upcoming study task(s)\n• ${events.length} upcoming campus event(s)${events[0] ? `, next is ${events[0].title} on ${events[0].date}` : ''}\nSay “open Campus Hub” for details. This uses the records currently loaded in your portal.`;
  }
  function compareCourses(q) {
    let keys = campusNames().filter(c => findCampus(q) === c.key).map(c => c.key);
    const aliases = {icet:/\b(icet|engineering college)\b/i, arts:/\b(arts college|arts and science)\b/i, poly:/\b(polytechnic|poly college)\b/i, law:/\b(law college|legal studies)\b/i, pharmacy:/\b(pharmacy)\b/i, school:/\b(public school)\b/i, iti:/\b(iti|industrial training institute)\b/i, kmlps:/\b(kmlps|primary school)\b/i};
    keys = Object.entries(aliases).filter(([,p]) => p.test(q)).map(([k]) => k);
    if (keys.length === 1) {
      const campus = collegeDatabase[keys[0]];
      const normalized = q.toLowerCase().replace(/[^a-z0-9 ]/g,' ');
      const courses = (campus.offerings || []).filter(o => normalized.includes(o.title.toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim()));
      if (courses.length >= 2) return `${campus.name}\n` + courses.map(o => `${o.title}\n${o.cat || 'Programme'} · ${o.desc || 'Confirm details with the institute.'}`).join('\n\n') + '\nConfirm current eligibility and availability with the institute.';
    }
    if (keys.length < 2) return 'Name two institutes to compare, for example “compare ICET and Law College”. For courses at one institute, name both full course titles and the institute.';
    return keys.map(key => { const c=collegeDatabase[key]; return `${c.name}\n${c.profileSummary || c.desc}\nProgrammes: ${(c.offerings || []).map(o => o.title).slice(0,8).join(', ') || 'Check with the institute'}`; }).join('\n\n') + '\nConfirm current admissions and availability with each institute.';
  }
  function quiz(topic) {
    const note = typeof findAcademicNote === 'function' ? findAcademicNote(topic, 'student') : null;
    if (!note) return 'Tell me a specific subject or topic with published study notes. I can make a practice prompt from a matching note when one is available.';
    lastQuiz = { title:note.title, content:String(note.content || '').slice(0,1800), step:0 };
    return `Practice on ${note.title}\n1. Explain the main idea in your own words.\n2. Give a practical example.\n3. What is one limitation or common mistake?\nAnswer here and I can help you review the key points.`;
  }
  function formGuide(q) {
    if (/\b(gate.?pass|exit pass)\b/i.test(q)) return {text:'For a gate pass, sign in to your student portal, open Applications and choose Gate Pass. Enter the destination, purpose and travel times, then review and submit. I can open the student portal.', action:async () => { openPortalModal(); await showLoginForm('student'); }};
    if (/\b(bug|problem report|feedback)\b/i.test(q)) return {text:'Open Report a problem, describe what happened and what you expected, then review and submit.', action:() => openBugReport()};
    if (/\b(college request|needs board)\b/i.test(q)) return {text:'Choose your college, open its College needs board, describe the improvement and review the form before sending.', action:() => focusSection('campusRequestBoard')};
    return {text:'I can guide you through a gate pass, problem report or college request. Name the form you need help with.'};
  }
  async function resolve(question) {
    const original = String(question || '');
    let q = original;
    if (typeof currentLang !== 'undefined' && currentLang !== 'en') q += ' ' + await Promise.race([translateText(original,'en',currentLang).catch(() => original),new Promise(r => setTimeout(() => r(original),1500))]);
    if (/\b(admin|administrator|admin dashboard|admin panel)\b/i.test(q)) return null;
    if (/\b(change language|switch language|speak|translate to)\b/i.test(q)) {
      const lang = Object.entries(languageNames).find(([name]) => new RegExp(`\\b${name}\\b`,'i').test(q));
      if (lang) return {text:`Switching to ${lang[0]}.`,action:() => changeLanguage(lang[1])};
    }
    if (/\b(compare|comparison|versus|vs)\b/i.test(q)) return {text:compareCourses(q)};
    const namedCampus = findCampus(q);
    const overviewRequest = /\b(about|overview|basic details|details|tell me|information|introduce)\b/i.test(q);
    if (namedCampus && overviewRequest) {
      const campus = collegeDatabase[namedCampus];
      const programmes = (campus.offerings || []).filter(item => !/not confirmed/i.test(item.title)).slice(0,8).map(item => item.title);
      return {text:`${campus.name}\n• ${campus.profileSummary || campus.desc}\n• Location: ${campus.sub || campus.address || 'Confirm with the institute'}\n• Programmes: ${programmes.join(', ') || 'Confirm with the institute'}\n• Facilities: ${campus.facilitiesSummary || 'Confirm with the institute'}\n• Admissions: ${campus.admissionSummary || 'Confirm with the institute'}\n• Contact: ${[campus.phone,campus.email].filter(Boolean).join(' · ') || 'Check the institute directory'}`};
    }
    if (/\b(daily briefing|today.s plan|today.s schedule|my day|my deadlines|daily summary)\b/i.test(q)) {
      if (studentReady()) await Promise.allSettled([loadCampusLife(),loadStudentAssignments(),loadStudentTimetable()]);
      return {text:briefing()};
    }
    if (/\b(practice questions|practice quiz|quiz me|test me)\b/i.test(q)) return {text:quiz(q.replace(/\b(practice questions|practice quiz|quiz me|test me|on|about)\b/gi,''))};
    if (lastQuiz && /\b(review my answer|check my answer)\b/i.test(q)) return {text:`For ${lastQuiz.title}, compare your answer with the published notes:\n${lastQuiz.content}\nExplain any gaps you notice and try again.`};
    if (lastQuiz && /\b(my answer is|answer:|my answer:)\s*\S/i.test(q)) {
      const answer = q.replace(/^.*?\b(my answer is|answer:|my answer:)\s*/i,'').slice(0,1500);
      const feedback = await requestSmartAI('campus', `Review this practice answer on ${lastQuiz.title}. Use only these study notes: ${lastQuiz.content}. Give brief constructive feedback and one next question. Student answer: ${answer}`, currentActiveKey);
      return {text:feedback || `Review your answer against the published notes on ${lastQuiz.title}:\n${lastQuiz.content}`};
    }
    if (/\b(form assistant|help (?:me )?fill|application help|guide me through)\b/i.test(q)) return formGuide(q);
    if (/\b(campus journey|admission journey|admission plan)\b/i.test(q)) {
      const key=findCampus(q) || (document.getElementById('collegeContent')?.classList.contains('hidden') ? null : currentActiveKey);
      if (!key) return {text:'Which institute are you considering? Name it and I can outline the admission steps using its published information.'};
      return {text:`Your journey for ${collegeDatabase[key].name}\n1. Review programmes and entry requirements.\n2. Confirm current dates, fees and documents with the institute.\n3. Use the official admission route.\n4. Keep your application reference and follow up with the office.\n${collegeDatabase[key].admissionSummary || ''}`};
    }
    if (/\b(read (?:this|your answer|aloud)|voice (?:on|off)|accessibility help)\b/i.test(q)) {
      if (/\bvoice (on|off)\b/i.test(q)) {
        const enabled = /\bvoice on\b/i.test(q);
        return {text:`Voice replies ${enabled ? 'enabled' : 'disabled'}.`,action:() => { window.campusChatVoiceReplies=enabled; const button=document.getElementById('campusChatVoiceToggle'); if(button) {button.textContent=enabled?'Voice on':'Voice off';button.setAttribute('aria-pressed',String(enabled));} }};
      }
      return {text:'I can read my latest response aloud and highlight sections when you say “highlight campus stories” or “highlight contact”.',action:() => { const messages=document.getElementById('chatMessages'); const answers=[...(messages?.children || [])].filter(el=>!el.classList.contains('ml-auto')); const text=answers.at(-2)?.textContent || answers.at(-1)?.textContent; if(text) window.speakLilyText?.(text,currentLang); }};
    }
    if (/\b(recommend|discover|suggest)\b.*\b(clubs|events|workshops|projects)\b/i.test(q)) {
      if (!studentReady()) return {text:'Sign in to Campus Hub to see activities published for your institute.'};
      await loadCampusLife();
      const interests = getCampusInterests();
      const events = (campusLifeData.events || []).filter(e => e.date >= campusToday()).map(e => ({...e,score:campusEventInterestScore(e,interests)})).sort((a,b) => b.score-a.score || a.date.localeCompare(b.date)).slice(0,5);
      const projects = /\bprojects\b/i.test(q) ? (campusLifeData.projects || []).filter(p => p.status === 'published').slice(0,5) : [];
      if (projects.length) return {text:'Published student projects\n'+projects.map(p=>`• ${p.title}${p.field ? ' · '+p.field : ''}`).join('\n')};
      return {text:events.length ? 'Upcoming activities\n'+events.map(e=>`• ${e.title} · ${e.date}${e.location ? ' · '+e.location : ''}`).join('\n') : 'No upcoming activities are published for your institute yet.'};
    }
    const action = /\b(open|take me|go to|show me|find|highlight|where is|where can i find)\b/i.test(q);
    if (action && /\b(that one|it again|last one|open that)\b/i.test(q) && lastDestination) return {text:`Opening ${lastDestination[0]}.`,action:() => openDestination(lastDestination,null)};
    if (action) {
      const dest = destinations.find(([,pattern]) => pattern.test(q));
      if (dest) { const campus=findCampus(q); if (campus && studentReady() && ['Campus Hub','inbox','Skill Learner','Escape Room'].includes(dest[0]) && campus !== currentSessionCampusKey) return {text:'Your student session belongs to another institute. Sign out and sign in to the requested institute first.'}; lastDestination=dest; return {text:`Opening ${dest[0]}.`,action:() => openDestination(dest,campus)}; }
      const sections = [['campus stories','trustCampusStories'],['mission','trustMissionVision'],['values','trustValues'],['institutions','trustInstitutes'],['department','details'],['contact','contact']];
      const section = sections.find(([label]) => q.toLowerCase().includes(label));
      if (section) return {text:`Highlighting ${section[0]}.`,action:() => { window.closeLilyConversation?.(); focusSection(section[1]); }};
    }
    return null;
  }
  const previous = window.resolveTaraNavigation;
  window.resolveTaraNavigation = async question => (await resolve(question)) || (previous ? previous(question) : null);
  window.TaraCampusTools = { resolve, focusSection };
})();
