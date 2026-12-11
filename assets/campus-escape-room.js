(() => {
  'use strict';

  const missions = [
    { id: 'signal-station', title: 'Signal Station', subject: 'Computing & logic', icon: 'fa-tower-broadcast', story: 'The campus network has gone dark. Solve three clues to restore the signal and open the control room.', questions: [
      { prompt: 'The backup panel shows 1101 in binary. What is that value in decimal?', choices: ['11', '13', '15', '21'], answer: 1, hints: ['Read place values from right to left: 1, 2, 4, 8.', 'Add the places with a 1: 8 + 4 + 1.'], digit: '1' },
      { prompt: 'A link carries 60 Mbps. Four lab devices use 10 Mbps each. How much bandwidth remains?', choices: ['10 Mbps', '20 Mbps', '30 Mbps', '40 Mbps'], answer: 1, hints: ['First find the total used by the four devices.', 'Subtract 4 × 10 from 60.'], digit: '3' },
      { prompt: 'A secure door opens only when the keycard AND the PIN are both valid. Which logic gate matches that rule?', choices: ['OR', 'NOT', 'AND', 'XOR'], answer: 2, hints: ['The word “both” is the important clue.', 'The output is true only when both inputs are true.'], digit: '7' }
    ] },
    { id: 'power-lab', title: 'Power Lab', subject: 'Physics & engineering', icon: 'fa-bolt', story: 'The lab power circuit needs three safe calculations before its lights can come back on.', questions: [
      { prompt: 'A 12-volt supply is connected to a 4-ohm resistor. Using V = I × R, what current flows?', choices: ['2 A', '3 A', '8 A', '48 A'], answer: 1, hints: ['Rearrange the formula to find current.', 'Current = voltage ÷ resistance.'], digit: '3' },
      { prompt: 'Two resistors, 2 Ω and 6 Ω, are connected in series. What is the total resistance?', choices: ['3 Ω', '4 Ω', '8 Ω', '12 Ω'], answer: 2, hints: ['In a series circuit, resistances add together.', 'Add 2 and 6.'], digit: '8' },
      { prompt: 'A device uses 12 volts and 2 amps. Using P = V × I, what is its power?', choices: ['6 W', '14 W', '24 W', '120 W'], answer: 2, hints: ['Power equals voltage multiplied by current.', 'Calculate 12 × 2.'], digit: '4' }
    ] },
    { id: 'greenhouse-control', title: 'Greenhouse Control', subject: 'Science & data', icon: 'fa-seedling', story: 'The greenhouse sensors need a quick check. Use the readings to restore the automatic watering system.', questions: [
      { prompt: 'Three sensor readings are 16, 20, and 24. What is their mean (average)?', choices: ['18', '20', '22', '24'], answer: 1, hints: ['Add all three readings, then divide by how many there are.', '(16 + 20 + 24) ÷ 3.'], digit: '2' },
      { prompt: 'The greenhouse starts at 18°C and warms by 3°C each hour. What is the temperature after 2 hours?', choices: ['21°C', '23°C', '24°C', '27°C'], answer: 2, hints: ['Find the total increase over two hours.', 'Add 3°C twice to 18°C.'], digit: '5' },
      { prompt: 'A 5-litre tank is 40% used. How much water remains?', choices: ['1 L', '2 L', '3 L', '4 L'], answer: 2, hints: ['If 40% is used, what percentage remains?', '60% of 5 litres is 3 litres.'], digit: '3' }
    ] }
  ];

  let run = null;
  let timer = 0;
  const panel = () => document.getElementById('campusEscapeRoomSection');
  const view = () => document.getElementById('escapeRoomView');
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const key = () => 'ilahia-campus-escape-v1:' + encodeURIComponent(currentSessionCampusKey || 'campus') + ':' + encodeURIComponent(currentSessionUserId || 'student');
  const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  function loadProgress() {
    try { const data = JSON.parse(localStorage.getItem(key()) || '{}'); return data && data.rooms && typeof data.rooms === 'object' ? data : { rooms: {} }; }
    catch (_) { return { rooms: {} }; }
  }
  function saveProgress(data) { try { localStorage.setItem(key(), JSON.stringify(data)); } catch (_) {} }
  function stopTimer() { if (timer) { clearInterval(timer); timer = 0; } }

  function renderHome() {
    const root = view();
    if (!root) return;
    if (run) { renderPuzzle(); if (run.timed) startTimer(); return; }
    const progress = loadProgress();
    const cleared = missions.filter(room => progress.rooms[room.id]?.cleared).length;
    const points = missions.reduce((sum, room) => sum + Number(progress.rooms[room.id]?.bestScore || 0), 0);
    const cards = missions.map((room, index) => {
      const record = progress.rooms[room.id] || {};
      const unlocked = index === 0 || Boolean(progress.rooms[missions[index - 1].id]?.cleared);
      const tone = ['border-cyan-400/30 bg-cyan-400/10 text-cyan-200', 'border-amber-400/30 bg-amber-400/10 text-amber-200', 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'][index];
      return '<article class="flex flex-col rounded-xl border ' + (unlocked ? 'border-slate-700 bg-slate-800' : 'border-slate-800 bg-slate-900/50 opacity-70') + ' p-4"><div class="flex items-start justify-between gap-2"><span class="grid h-10 w-10 place-items-center rounded-xl ' + tone + '"><i class="fa-solid ' + room.icon + ' text-lg" aria-hidden="true"></i></span><span class="rounded-full border px-2 py-1 text-[9px] font-bold ' + (record.cleared ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' : 'border-slate-600 text-slate-300') + '">' + (record.cleared ? 'Room cleared' : 'Room ' + (index + 1)) + '</span></div><h4 class="mt-3 font-extrabold text-white">' + escapeHtml(room.title) + '</h4><p class="mt-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">' + escapeHtml(room.subject) + '</p><p class="mt-2 min-h-12 text-xs leading-relaxed text-slate-300">' + escapeHtml(room.story) + '</p>' + (record.cleared ? '<p class="mt-2 text-[10px] font-bold text-emerald-200">Best score: ' + Number(record.bestScore || 0) + ' · Best time: ' + escapeHtml(record.bestTime || '—') + '</p>' : '<p class="mt-2 text-[10px] text-slate-400">3 puzzles · hints included</p>') + '<div class="mt-auto grid grid-cols-2 gap-2 pt-4"><button type="button" ' + (!unlocked ? 'disabled' : '') + ' onclick="startCampusEscapeRoom(\'' + room.id + '\',false)" class="rounded-lg bg-slate-700 px-2 py-2 text-[10px] font-bold text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50">' + (unlocked ? 'Play relaxed' : 'Locked') + '</button><button type="button" ' + (!unlocked ? 'disabled' : '') + ' onclick="startCampusEscapeRoom(\'' + room.id + '\',true)" class="rounded-lg bg-amber-400 px-2 py-2 text-[10px] font-black text-slate-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"><i class="fa-solid fa-stopwatch mr-1"></i>3-min challenge</button></div></article>';
    }).join('');
    root.innerHTML = '<div class="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p class="text-[10px] font-black uppercase tracking-[.2em] text-amber-300">Ilahia Campus Quest</p><h3 class="mt-1 text-lg font-black">Choose a mission</h3><p class="mt-1 text-xs text-slate-300">Solve three clues, collect the code, and unlock the next room.</p></div><div class="rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-right"><span class="block text-[9px] font-bold uppercase tracking-wider text-amber-200">Personal bests</span><strong class="text-xl text-white">' + cleared + ' / ' + missions.length + ' rooms</strong><span class="block text-[10px] text-amber-100">' + points + ' points combined</span></div></div><div class="grid gap-3 md:grid-cols-3">' + cards + '</div><p class="mt-4 rounded-lg border border-slate-700 bg-slate-800/70 p-3 text-[10px] leading-relaxed text-slate-300"><i class="fa-solid fa-shield-halved mr-1 text-amber-300"></i>Play relaxed or try the optional timer. Hints are always available. These scores never affect grades or official records.</p>';
  }

  function startCampusEscapeRoom(id, timed) {
    if (currentSessionRole !== 'student' || !currentSessionUserId) return;
    const index = missions.findIndex(room => room.id === id);
    const progress = loadProgress();
    if (index < 0 || (index > 0 && !progress.rooms[missions[index - 1].id]?.cleared)) return;
    stopTimer();
    run = { id, timed: Boolean(timed), step: 0, score: 0, hints: 0, mistakes: 0, disabled: [], remaining: 180, startedAt: Date.now(), owner: key(), answered: false };
    renderPuzzle();
    if (run.timed) startTimer();
  }

  function startTimer() {
    if (!run?.timed || timer) return;
    timer = setInterval(() => {
      if (!run || run.owner !== key() || panel()?.classList.contains('hidden') || panel()?.closest('#studentDashboardCard')?.classList.contains('hidden')) { stopTimer(); return; }
      run.remaining = Math.max(0, run.remaining - 1);
      const clock = document.getElementById('escapeRoomTimer');
      if (clock) clock.textContent = formatTime(run.remaining);
      if (run.remaining <= 0) { stopTimer(); showTimeout(); }
    }, 1000);
  }

  function renderPuzzle() {
    const root = view();
    if (!root || !run) return;
    if (run.owner !== key()) { run = null; renderHome(); return; }
    const room = missions.find(item => item.id === run.id);
    const puzzle = room?.questions[run.step];
    if (!puzzle) return;
    root.innerHTML = '<div class="mb-5 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white"><i class="fa-solid fa-arrow-left mr-1"></i>Mission list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">' + escapeHtml(room.subject) + '</p><h3 class="mt-1 text-xl font-black">' + escapeHtml(room.title) + '</h3></div><div class="flex gap-2"><span class="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-center"><small class="block text-[8px] uppercase text-slate-400">Puzzle</small><strong>' + (run.step + 1) + ' / ' + room.questions.length + '</strong></span>' + (run.timed ? '<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">' + formatTime(run.remaining) + '</strong></span>' : '<span class="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-center text-cyan-100"><small class="block text-[8px] uppercase">Mode</small><strong>Relaxed</strong></span>') + '<span class="rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 py-2 text-center text-amber-100"><small class="block text-[8px] uppercase">Points</small><strong>' + run.score + '</strong></span></div></div><div class="mb-5 flex gap-2" aria-label="Mission progress">' + room.questions.map((_, index) => '<span class="h-1.5 flex-1 rounded-full ' + (index < run.step ? 'bg-emerald-400' : index === run.step ? 'bg-amber-300' : 'bg-slate-700') + '"></span>').join('') + '</div><article class="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-4 sm:p-6"><div class="mb-3 flex items-center gap-2 text-amber-200"><i class="fa-solid fa-lock-open" aria-hidden="true"></i><span class="text-[9px] font-black uppercase tracking-widest">Door ' + (run.step + 1) + ' · Solve to collect its code digit</span></div><h4 class="text-base font-bold leading-relaxed text-white sm:text-lg">' + escapeHtml(puzzle.prompt) + '</h4><div class="mt-4 grid gap-2 sm:grid-cols-2">' + puzzle.choices.map((choice, index) => '<button type="button" ' + (run.disabled.includes(index) || run.answered ? 'disabled' : '') + ' onclick="answerCampusEscapeRoom(' + index + ')" class="rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-left text-xs font-semibold text-slate-100 transition hover:border-amber-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">' + escapeHtml(choice) + '</button>').join('') + '</div><div class="mt-4 flex flex-wrap items-center gap-2"><button type="button" onclick="revealCampusEscapeHint()" ' + (run.answered || run.hints >= puzzle.hints.length ? 'disabled' : '') + ' class="rounded-lg border border-amber-300/40 px-3 py-2 text-[10px] font-bold text-amber-100 hover:bg-amber-300/10 disabled:opacity-50"><i class="fa-regular fa-lightbulb mr-1"></i>' + (run.hints >= puzzle.hints.length ? 'All hints used' : 'Hint ' + (run.hints + 1) + ' of ' + puzzle.hints.length) + '</button><span class="text-[9px] text-slate-400">Hints lower this puzzle’s points a little.</span></div><div id="escapeRoomHint" class="mt-2 hidden rounded-lg border border-amber-300/20 bg-amber-300/10 p-3 text-xs text-amber-100"></div><div id="escapeRoomFeedback" class="mt-3" aria-live="polite"></div></article><p class="mt-3 text-[10px] text-slate-400">Back to portal pauses the timer; your current puzzle stays here.</p>';
  }

  function answerCampusEscapeRoom(index) {
    if (!run || run.answered) return;
    const room = missions.find(item => item.id === run.id), puzzle = room?.questions[run.step];
    if (!puzzle || !Number.isInteger(index) || index < 0 || index >= puzzle.choices.length) return;
    if (index !== puzzle.answer) {
      run.mistakes++;
      run.disabled.push(index);
      const feedback = document.getElementById('escapeRoomFeedback');
      if (feedback) feedback.innerHTML = '<p class="rounded-lg border border-rose-300/30 bg-rose-400/10 p-3 text-xs text-rose-100"><i class="fa-solid fa-rotate-left mr-1"></i>That lock is still closed. Try another answer or reveal a hint.</p>';
      const button = view()?.querySelectorAll('button[onclick^="answerCampusEscapeRoom"]')[index];
      if (button) button.disabled = true;
      return;
    }
    run.answered = true;
    const earned = Math.max(20, 100 - run.hints * 20 - run.mistakes * 10);
    run.score += earned;
    view()?.querySelectorAll('button[onclick^="answerCampusEscapeRoom"]').forEach(button => { button.disabled = true; });
    const feedback = document.getElementById('escapeRoomFeedback');
    if (feedback) feedback.innerHTML = '<div class="rounded-lg border border-emerald-300/30 bg-emerald-400/10 p-3 text-xs text-emerald-100"><strong><i class="fa-solid fa-unlock mr-1"></i>Lock open! +' + earned + ' points</strong><p class="mt-1">Clue digit collected: <strong class="text-lg text-white">' + escapeHtml(puzzle.digit) + '</strong></p></div><button type="button" onclick="continueCampusEscapeRoom()" class="mt-3 rounded-lg bg-emerald-400 px-4 py-2.5 text-xs font-black text-emerald-950 hover:bg-emerald-300">' + (run.step === room.questions.length - 1 ? 'Unlock the exit' : 'Next puzzle') + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>';
    document.getElementById('escapeRoomHint')?.classList.add('hidden');
  }

  function revealCampusEscapeHint() {
    if (!run || run.answered) return;
    const puzzle = missions.find(item => item.id === run.id)?.questions[run.step];
    if (!puzzle || run.hints >= puzzle.hints.length) return;
    const hint = document.getElementById('escapeRoomHint');
    run.hints++;
    if (hint) { hint.classList.remove('hidden'); hint.innerHTML = '<strong>Hint ' + run.hints + ':</strong> ' + escapeHtml(puzzle.hints[run.hints - 1]); }
    const button = view()?.querySelector('button[onclick="revealCampusEscapeHint()"]');
    if (button) button.innerHTML = '<i class="fa-regular fa-lightbulb mr-1"></i>' + (run.hints < puzzle.hints.length ? 'Hint ' + (run.hints + 1) + ' of ' + puzzle.hints.length : 'All hints used');
  }

  function continueCampusEscapeRoom() {
    if (!run?.answered) return;
    const room = missions.find(item => item.id === run.id);
    if (run.step < room.questions.length - 1) { run.step++; run.hints = 0; run.mistakes = 0; run.disabled = []; run.answered = false; renderPuzzle(); return; }
    stopTimer();
    const finished = run, code = room.questions.map(item => item.digit).join('');
    const bonus = finished.timed ? Math.ceil(finished.remaining / 6) : 0, score = finished.score + bonus;
    const elapsed = Math.max(1, finished.timed ? 180 - finished.remaining : Math.round((Date.now() - finished.startedAt) / 1000));
    const progress = loadProgress(), previous = progress.rooms[room.id] || {}, isBest = !previous.cleared || score > Number(previous.bestScore || 0);
    progress.rooms[room.id] = { cleared: true, bestScore: Math.max(score, Number(previous.bestScore || 0)), bestTime: isBest ? formatTime(elapsed) : previous.bestTime || formatTime(elapsed), completedAt: new Date().toISOString() };
    saveProgress(progress); run = null;
    const nextText = room.id !== missions[missions.length - 1].id ? 'The next room is now unlocked.' : 'You cleared every room. Campus quest complete!';
    view().innerHTML = '<div class="mx-auto max-w-2xl py-5 text-center"><div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-amber-300/50 bg-amber-300/10 text-3xl text-amber-200"><i class="fa-solid fa-door-open" aria-hidden="true"></i></div><p class="mt-4 text-[10px] font-black uppercase tracking-[.22em] text-emerald-300">Mission cleared</p><h3 class="mt-1 text-2xl font-black">You escaped ' + escapeHtml(room.title) + '!</h3><p class="mt-2 text-xs text-slate-300">You used this code to open the exit:</p><div class="mx-auto mt-4 flex max-w-xs justify-center gap-2">' + code.split('').map(digit => '<span class="grid h-12 w-12 place-items-center rounded-xl border border-amber-300/40 bg-amber-300/10 font-mono text-2xl font-black text-amber-100">' + escapeHtml(digit) + '</span>').join('') + '</div><p class="mt-4 text-2xl font-black text-amber-200">' + score + ' <span class="text-xs">points</span></p>' + (bonus ? '<p class="mt-1 text-[10px] text-slate-300">Includes ' + bonus + ' time bonus points.</p>' : '') + '<p class="mt-4 rounded-lg border border-slate-700 bg-slate-800 p-3 text-[10px] text-slate-300">' + (isBest ? 'New personal best saved! ' : 'Mission clear saved. Your best score is ' + progress.rooms[room.id].bestScore + '. ') + nextText + '</p><div class="mt-5 flex flex-wrap justify-center gap-2"><button type="button" onclick="renderCampusEscapeRoomHome()" class="rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 hover:bg-amber-300">Choose next room</button><button type="button" onclick="startCampusEscapeRoom(\'' + room.id + '\',false)" class="rounded-lg border border-slate-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800">Replay relaxed</button></div></div>';
  }

  function showTimeout() {
    run = null;
    const root = view();
    if (root) root.innerHTML = '<div class="mx-auto max-w-lg py-8 text-center"><span class="text-4xl text-rose-200"><i class="fa-regular fa-clock" aria-hidden="true"></i></span><h3 class="mt-3 text-xl font-black">Time is up!</h3><p class="mt-2 text-xs text-slate-300">Try relaxed mode or give the timed challenge another go. Your best scores are safe.</p><button type="button" onclick="renderCampusEscapeRoomHome()" class="mt-5 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">Back to rooms</button></div>';
  }

  function quitCampusEscapeRoom() { stopTimer(); run = null; renderHome(); }
  function openCampusEscapeRoom() {
    if (currentSessionRole !== 'student' || !currentSessionUserId) return;
    document.getElementById('studentSkillLearnerSection')?.classList.add('hidden');
    window.closeStudentCampusHub?.();
    panel()?.classList.remove('hidden');
    renderHome();
  }
  function closeCampusEscapeRoom() { stopTimer(); panel()?.classList.add('hidden'); }

  window.openCampusEscapeRoom = openCampusEscapeRoom;
  window.closeCampusEscapeRoom = closeCampusEscapeRoom;
  window.startCampusEscapeRoom = startCampusEscapeRoom;
  window.answerCampusEscapeRoom = answerCampusEscapeRoom;
  window.revealCampusEscapeHint = revealCampusEscapeHint;
  window.continueCampusEscapeRoom = continueCampusEscapeRoom;
  window.quitCampusEscapeRoom = quitCampusEscapeRoom;
  window.renderCampusEscapeRoomHome = renderHome;
})();
