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
    ] },
    { id: 'number-ninja', title: 'Number Ninja', subject: 'Maths & patterns', icon: 'fa-calculator', story: 'A puzzle bot has scrambled the access code. Spot the patterns and restore its three number keys.', questions: [
      { prompt: 'What comes next in the sequence 3, 6, 12, 24, …?', choices: ['30', '36', '48', '52'], answer: 2, hints: ['Look at how each number changes to the next.', 'Each number is doubled.'], digit: '4' },
      { prompt: 'A club has 28 learners. Half join the robotics team. How many learners is that?', choices: ['7', '12', '14', '16'], answer: 2, hints: ['Half means divide by two.', '28 ÷ 2 = ?'], digit: '1' },
      { prompt: 'A rectangle is 8 cm long and 5 cm wide. What is its perimeter?', choices: ['13 cm', '26 cm', '40 cm', '80 cm'], answer: 1, hints: ['Perimeter adds all four sides.', 'Use 2 × (length + width).'], digit: '6' }
    ] },
    { id: 'word-detective', title: 'Word Detective', subject: 'Language & reading', icon: 'fa-magnifying-glass', story: 'Three clues are hidden in the library archive. Use vocabulary and careful reading to unlock the word vault.', questions: [
      { prompt: 'Which word is closest in meaning to “curious”?', choices: ['Eager to learn', 'Ready to sleep', 'Easy to break', 'Afraid to speak'], answer: 0, hints: ['A curious person wants to find something out.', 'Think of someone asking lots of questions.'], digit: '2' },
      { prompt: 'Which sentence uses “their” correctly?', choices: ['Their going home now.', 'The books are over their.', 'Their project won first place.', 'Put it over their.'], answer: 2, hints: ['“Their” shows that something belongs to people.', 'Which sentence shows ownership?'], digit: '8' },
      { prompt: 'A story says, “Mina packed an umbrella and hurried outside as dark clouds gathered.” What is most likely next?', choices: ['It may rain.', 'The sun will set at noon.', 'Mina is going swimming.', 'The clouds will turn into birds.'], answer: 0, hints: ['Look at the umbrella and the dark clouds.', 'What weather do umbrellas help with?'], digit: '3' }
    ] },
    { id: 'eco-rescue', title: 'Eco Rescue', subject: 'Environment & science', icon: 'fa-leaf', story: 'Help the campus eco-team protect water and wildlife by solving three practical science clues.', questions: [
      { prompt: 'Which action usually saves the most water while brushing your teeth?', choices: ['Keep the tap running', 'Turn the tap off while brushing', 'Use a longer rinse', 'Fill a bucket and leave it'], answer: 1, hints: ['Water is not needed while the brush is moving.', 'Stop the flow until rinsing.'], digit: '5' },
      { prompt: 'A reusable bottle holds 750 ml. How much water do two full bottles hold?', choices: ['750 ml', '1,000 ml', '1,250 ml', '1,500 ml'], answer: 3, hints: ['Two bottles means multiply the amount by two.', '750 + 750 = ?'], digit: '0' },
      { prompt: 'Which choice best helps a local pollinator garden?', choices: ['Plant native flowers', 'Remove every flowering plant', 'Spray flowers daily with pesticide', 'Cover the soil with plastic'], answer: 0, hints: ['Pollinators need a safe source of nectar.', 'Choose flowers that grow naturally in the area.'], digit: '9' }
    ] },
    { id: 'sudoku-starter', title: 'Sudoku Starter', subject: 'Numbers & logic', icon: 'fa-border-all', gameType: 'sudoku', story: 'Fill the 4×4 grid so every row, column and 2×2 box contains the numbers 1 to 4 exactly once.', questions: [] },
    { id: 'sudoku-advanced', title: 'Sudoku Master', subject: 'Advanced logic', icon: 'fa-border-all', gameType: 'sudoku9', story: 'Solve a full 9×9 Sudoku with 3×3 boxes. Fewer clues make this a serious logic challenge.', questions: [] },
    { id: 'chess-arena', title: 'Chess Arena', subject: 'Strategy & foresight', icon: 'fa-chess', gameType: 'chess', story: 'Choose White or Black and play a complete match against a strong chess bot, with castling, en passant, promotion, checkmate, stalemate and draw rules.', questions: [] },
    { id: "knights-tour", title: "Knight's Tour", subject: 'Advanced planning', icon: 'fa-chess-knight', gameType: 'knight-tour', story: 'Visit all 64 squares with a knight. Land on every square exactly once, and avoid trapping yourself before the board is complete.', questions: [] },
    { id: 'cipher-mastermind', title: 'Cipher Mastermind', subject: 'Codebreaking & deduction', icon: 'fa-user-secret', gameType: 'codebreaker', story: 'Crack a hidden five-digit code with exact-position and misplaced-digit clues. Digits do not repeat, and you have eight attempts.', questions: [] },
    { id: 'memory-match', title: 'Memory Match', subject: 'Focus & visual memory', icon: 'fa-brain', gameType: 'memory-match', story: 'Find eight matching pairs in as few moves as possible. The board is shuffled every round.', questions: [] },
    { id: 'memory-master', title: 'Memory Master', subject: 'Advanced visual memory', icon: 'fa-brain', gameType: 'memory-master', story: 'Clear twelve shuffled pairs on a 24-card board. Track locations carefully and beat your move count.', questions: [] },
    { id: 'sequence-recall', title: 'Sequence Recall', subject: 'Working memory', icon: 'fa-eye', gameType: 'memory-sequence', story: 'Memorize an eight-symbol pattern, then reproduce it without mistakes. Three retries only.', questions: [] }
  ];

  const sudokuPuzzle = {
    givens: [1, 0, 0, 4, 0, 4, 1, 0, 2, 0, 4, 0, 0, 3, 0, 1],
    solution: [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1]
  };
  const advancedSudokuPuzzle = {
    givens: '530070000600195000098000060800060003400803001700020006060000280000419005000080079'.split('').map(Number),
    solution: '534678912672195348198342567859761423426853791713924856961537284287419635345286179'.split('').map(Number)
  };

  let run = null;
  let timer = 0;
  const panel = () => document.getElementById('campusEscapeRoomSection');
  const view = () => document.getElementById('escapeRoomView');
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const key = () => 'ilahia-campus-escape-v1:' + encodeURIComponent(currentSessionCampusKey || 'campus') + ':' + encodeURIComponent(currentSessionUserId || 'student');
  const validDifficulties = ['easy', 'normal', 'hard'];
  function getCampusGameDifficulty() { try { const value = localStorage.getItem(key() + ':difficulty'); return validDifficulties.includes(value) ? value : 'normal'; } catch (_) { return 'normal'; } }
  function setCampusGameDifficulty(value) { if (!validDifficulties.includes(value)) return; try { localStorage.setItem(key() + ':difficulty', value); } catch (_) {} renderHome(); }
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
      const unlocked = Boolean(room.gameType) || index === 0 || Boolean(progress.rooms[missions[index - 1].id]?.cleared);
      const tone = ['border-cyan-400/30 bg-cyan-400/10 text-cyan-200', 'border-amber-400/30 bg-amber-400/10 text-amber-200', 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'][index % 3];
      const details = { sudoku:'4×4 grid · hints included', sudoku9:'9×9 grid · 3×3 boxes', chess:'Full local chess · complete rules', 'knight-tour':'64-square tour · no repeats', codebreaker:'5 digits · 8 attempts', 'memory-match':'8 pairs · shuffled board', 'memory-master':'12 pairs · 24 cards', 'memory-sequence':'8 symbols · 3 retries' }[room.gameType] || '3 puzzles · hints included';
      const play = { sudoku:'Play Sudoku', sudoku9:'Play 9×9', chess:'Play full chess', 'knight-tour':'Start tour', codebreaker:'Break the code', 'memory-match':'Play memory', 'memory-master':'Play hard memory', 'memory-sequence':'Play sequence' }[room.gameType] || 'Play relaxed';
      const timed = { sudoku:'Timed Sudoku', sudoku9:'Timed 9×9', chess:'Timed chess', 'knight-tour':'Timed tour', codebreaker:'Timed code', 'memory-match':'Timed memory', 'memory-master':'Timed hard memory', 'memory-sequence':'Timed recall' }[room.gameType] || '3-min challenge';
      return `<article class="flex flex-col rounded-xl border ${unlocked ? 'border-slate-700 bg-slate-800' : 'border-slate-800 bg-slate-900/50 opacity-70'} p-4"><div class="flex items-start justify-between gap-2"><span class="grid h-10 w-10 place-items-center rounded-xl ${tone}"><i class="fa-solid ${room.icon} text-lg" aria-hidden="true"></i></span><span class="rounded-full border px-2 py-1 text-[9px] font-bold ${record.cleared ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' : 'border-slate-600 text-slate-300'}">${record.cleared ? 'Game cleared' : 'Game ' + (index + 1)}</span></div><h4 class="mt-3 font-extrabold text-white">${escapeHtml(room.title)}</h4><p class="mt-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">${escapeHtml(room.subject)}</p><p class="mt-2 min-h-12 text-xs leading-relaxed text-slate-300">${escapeHtml(room.story)}</p>${record.cleared ? '<p class="mt-2 text-[10px] font-bold text-emerald-200">Best score: ' + Number(record.bestScore || 0) + ' · Best time: ' + escapeHtml(record.bestTime || '—') + '</p>' : '<p class="mt-2 text-[10px] text-slate-400">' + details + '</p>'}<div class="mt-auto grid grid-cols-2 gap-2 pt-4"><button type="button" ${!unlocked ? 'disabled' : ''} onclick="startCampusEscapeRoom('${room.id}',false)" class="rounded-lg bg-slate-700 px-2 py-2 text-[10px] font-bold text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50">${unlocked ? play : 'Locked'}</button><button type="button" ${!unlocked ? 'disabled' : ''} onclick="startCampusEscapeRoom('${room.id}',true)" class="rounded-lg bg-amber-400 px-2 py-2 text-[10px] font-black text-slate-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"><i class="fa-solid fa-stopwatch mr-1"></i>${timed}</button></div></article>`;
    }).join('');
    const difficulty = getCampusGameDifficulty();
    root.innerHTML = '<div class="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p class="text-[10px] font-black uppercase tracking-[.2em] text-amber-300">Ilahia Campus Quest</p><h3 class="mt-1 text-lg font-black">Choose a game</h3><p class="mt-1 text-xs text-slate-300">Subject puzzles, hard Sudoku, full chess, codebreaking, a knight’s tour and tougher memory challenges.</p></div><div class="rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-right"><span class="block text-[9px] font-bold uppercase tracking-wider text-amber-200">Personal bests</span><strong class="text-xl text-white">' + cleared + ' / ' + missions.length + ' games</strong><span class="block text-[10px] text-amber-100">' + points + ' points combined</span></div></div><section class="mb-4 rounded-xl border border-slate-700 bg-slate-800/80 p-3" aria-label="Game difficulty"><p class="mb-2 text-[10px] font-bold uppercase tracking-wide text-slate-300">Choose difficulty</p><div class="grid grid-cols-3 gap-2">' + validDifficulties.map(level => '<button type="button" aria-pressed="' + (difficulty === level) + '" onclick="setCampusGameDifficulty(\'' + level + '\')" class="min-h-11 rounded-lg border px-3 py-2 text-xs font-bold capitalize ' + (difficulty === level ? 'border-amber-300 bg-amber-300 text-slate-950' : 'border-slate-600 bg-slate-900 text-white hover:border-amber-200') + '">' + level + '</button>').join('') + '</div><p class="mt-2 text-[10px] text-slate-400">Easy: 50% more time in timed games. Normal: standard time. Hard: 25% less timed-game time and a stronger chess bot. Sudoku puzzles stay the same.</p></section><div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">' + cards + '</div><p class="mt-4 rounded-lg border border-slate-700 bg-slate-800/70 p-3 text-[10px] leading-relaxed text-slate-300"><i class="fa-solid fa-shield-halved mr-1 text-amber-300"></i>Play relaxed or try the optional timer. These scores never affect grades or official records.</p>';
  }

  function startCampusEscapeRoom(id, timed) {
    if (currentSessionRole !== 'student' || !currentSessionUserId) return;
    const index = missions.findIndex(room => room.id === id);
    const progress = loadProgress();
    if (index < 0 || (!missions[index].gameType && index > 0 && !progress.rooms[missions[index - 1].id]?.cleared)) return;
    stopTimer();
    clearTimeout(run?.chessBotWatchdog);
    if (run?.chessWorker) { run.chessWorker.terminate(); run.chessWorker = null; }
    const gameType = missions[index].gameType;
    const config = gameType === 'sudoku9' ? advancedSudokuPuzzle : sudokuPuzzle;
    const baseDuration = ['sudoku9', 'chess', 'knight-tour'].includes(gameType) ? 900 : gameType === 'codebreaker' ? 600 : gameType === 'memory-master' ? 300 : 180;
    const difficulty = getCampusGameDifficulty(), duration = Math.round(baseDuration * (difficulty === 'easy' ? 1.5 : difficulty === 'hard' ? .75 : 1));
    run = { id, difficulty, timed: Boolean(timed), step: 0, score: 0, hints: 0, mistakes: 0, disabled: [], remaining: duration, initialDuration: duration, startedAt: Date.now(), owner: key(), answered: false, sudokuGrid: gameType?.startsWith('sudoku') ? [...config.givens] : null };
    if (gameType === 'memory-match' || gameType === 'memory-master') { const symbols = ['🔬', '🚀', '🌱', '📚', '⚙️', '🎨', '🔭', '🧪', '🧬', '🪐', '🧠', '🧩'].slice(0, gameType === 'memory-master' ? 12 : 8); run.memoryDeck = [...symbols, ...symbols].sort(() => Math.random() - 0.5); run.memoryMatched=[]; run.memoryFlips=[]; run.memoryMoves=0; }
    if (gameType === 'memory-sequence') { run.sequence = Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 4)); run.sequenceStep = 0; run.lives = 3; run.sequenceShown = false; }
    if (gameType === 'chess') { run.chessPosition = createChessPosition(); run.chessSelected = -1; run.chessSide = null; run.chessMessage = 'Choose your side. The chess bot plays the other color.'; run.chessRepetitions = { [chessPositionKey(run.chessPosition)]: 1 }; run.chessLastMove = ''; }
    if (gameType === 'knight-tour') { run.knightPath = [35]; run.knightMessage = 'Start at d4. Visit every square once.'; }
    if (gameType === 'codebreaker') { run.secretCode = [...'12345678'].sort(() => Math.random() - 0.5).slice(0, 5); run.codeGuesses = []; run.codeMessage = 'Enter five different digits from 1 to 8.'; }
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
    if (room?.gameType?.startsWith('sudoku')) { renderSudokuPuzzle(); return; }
    if (room?.gameType === 'chess') { renderChessPuzzle(); return; }
    if (room?.gameType === 'knight-tour') { renderKnightsTour(); return; }
    if (room?.gameType === 'codebreaker') { renderCodebreaker(); return; }
    if (room?.gameType === 'memory-match' || room?.gameType === 'memory-master') { renderMemoryMatch(); return; }
    if (room?.gameType === 'memory-sequence') { renderMemorySequence(); return; }
    const puzzle = room?.questions[run.step];
    if (!puzzle) return;
    root.innerHTML = '<div class="mb-5 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white"><i class="fa-solid fa-arrow-left mr-1"></i>Mission list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">' + escapeHtml(room.subject) + '</p><h3 class="mt-1 text-xl font-black">' + escapeHtml(room.title) + '</h3></div><div class="flex gap-2"><span class="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-center"><small class="block text-[8px] uppercase text-slate-400">Puzzle</small><strong>' + (run.step + 1) + ' / ' + room.questions.length + '</strong></span>' + (run.timed ? '<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">' + formatTime(run.remaining) + '</strong></span>' : '<span class="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-center text-cyan-100"><small class="block text-[8px] uppercase">Mode</small><strong>Relaxed</strong></span>') + '<span class="rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 py-2 text-center text-amber-100"><small class="block text-[8px] uppercase">Points</small><strong>' + run.score + '</strong></span></div></div><div class="mb-5 flex gap-2" aria-label="Mission progress">' + room.questions.map((_, index) => '<span class="h-1.5 flex-1 rounded-full ' + (index < run.step ? 'bg-emerald-400' : index === run.step ? 'bg-amber-300' : 'bg-slate-700') + '"></span>').join('') + '</div><article class="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-4 sm:p-6"><div class="mb-3 flex items-center gap-2 text-amber-200"><i class="fa-solid fa-lock-open" aria-hidden="true"></i><span class="text-[9px] font-black uppercase tracking-widest">Door ' + (run.step + 1) + ' · Solve to collect its code digit</span></div><h4 class="text-base font-bold leading-relaxed text-white sm:text-lg">' + escapeHtml(puzzle.prompt) + '</h4><div class="mt-4 grid gap-2 sm:grid-cols-2">' + puzzle.choices.map((choice, index) => '<button type="button" ' + (run.disabled.includes(index) || run.answered ? 'disabled' : '') + ' onclick="answerCampusEscapeRoom(' + index + ')" class="rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-left text-xs font-semibold text-slate-100 transition hover:border-amber-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">' + escapeHtml(choice) + '</button>').join('') + '</div><div class="mt-4 flex flex-wrap items-center gap-2"><button type="button" onclick="revealCampusEscapeHint()" ' + (run.answered || run.hints >= puzzle.hints.length ? 'disabled' : '') + ' class="rounded-lg border border-amber-300/40 px-3 py-2 text-[10px] font-bold text-amber-100 hover:bg-amber-300/10 disabled:opacity-50"><i class="fa-regular fa-lightbulb mr-1"></i>' + (run.hints >= puzzle.hints.length ? 'All hints used' : 'Hint ' + (run.hints + 1) + ' of ' + puzzle.hints.length) + '</button><span class="text-[9px] text-slate-400">Hints lower this puzzle’s points a little.</span></div><div id="escapeRoomHint" class="mt-2 hidden rounded-lg border border-amber-300/20 bg-amber-300/10 p-3 text-xs text-amber-100"></div><div id="escapeRoomFeedback" class="mt-3" aria-live="polite"></div></article><p class="mt-3 text-[10px] text-slate-400">Back to portal pauses the timer; your current puzzle stays here.</p>';
  }

  function renderSudokuPuzzle() {
    const root = view();
    if (!root || !run) return;
    const advanced = run.id === 'sudoku-advanced';
    const config = advanced ? advancedSudokuPuzzle : sudokuPuzzle;
    const size = advanced ? 9 : 4, boxSize = advanced ? 3 : 2;
    const cells = run.sudokuGrid.map((value, index) => {
      const given = config.givens[index] !== 0;
      const row = Math.floor(index / size), col = index % size;
      const borders = (col % boxSize === boxSize - 1 && col < size - 1 ? 'border-right:3px solid #fbbf24;' : '') + (row % boxSize === boxSize - 1 && row < size - 1 ? 'border-bottom:3px solid #fbbf24;' : '');
      return `<input type="text" inputmode="numeric" pattern="[1-${size}]" maxlength="1" aria-label="Row ${row + 1}, column ${col + 1}" ${given ? 'readonly' : ''} value="${value || ''}" oninput="setCampusSudokuCell(${index},this.value)" style="${borders}" class="aspect-square min-w-0 rounded-none border border-slate-600 bg-slate-950 p-0 text-center ${advanced ? 'text-xs sm:text-base' : 'text-2xl'} font-black text-white outline-none focus:z-10 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/40 read-only:bg-slate-700 read-only:text-amber-200">`;
    }).join('');
    const clock = run.timed ? `<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">${formatTime(run.remaining)}</strong></span>` : '<span class="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-center text-cyan-100"><small class="block text-[8px] uppercase">Mode</small><strong>Relaxed</strong></span>';
    root.innerHTML = `<div class="mb-5 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white"><i class="fa-solid fa-arrow-left mr-1"></i>Game list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">${escapeHtml(missions.find(item => item.id === run.id)?.subject)}</p><h3 class="mt-1 text-xl font-black">${advanced ? 'Sudoku Master · 9×9' : 'Sudoku Starter · 4×4'}</h3></div><div class="flex gap-2">${clock}<span class="rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 py-2 text-center text-amber-100"><small class="block text-[8px] uppercase">Hints used</small><strong>${run.hints}</strong></span></div></div><article class="mx-auto max-w-2xl rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-3 text-center sm:p-6"><p class="text-xs leading-relaxed text-slate-300">Fill each row, column and ${boxSize}×${boxSize} box with 1–${size}. Shaded cells are fixed clues. Gold lines mark the ${boxSize}×${boxSize} boxes.</p><div class="mx-auto mt-5 grid w-full ${advanced ? 'max-w-xs sm:max-w-md' : 'max-w-xs'} overflow-hidden rounded-lg border-2 border-amber-300 bg-slate-700" style="grid-template-columns:repeat(${size},minmax(0,1fr))" role="group" aria-label="${size} by ${size} Sudoku grid">${cells}</div><div id="escapeRoomFeedback" class="mt-3 min-h-8 text-xs" aria-live="polite">${run.hintMessage ? `<p class="rounded-lg border border-amber-300/20 bg-amber-300/10 p-2 text-amber-100">${escapeHtml(run.hintMessage)}</p>` : ''}</div><div class="mt-3 flex flex-wrap justify-center gap-2"><button type="button" onclick="revealCampusEscapeHint()" ${run.hints >= 3 ? 'disabled' : ''} class="rounded-lg border border-amber-300/40 px-3 py-2 text-[10px] font-bold text-amber-100 hover:bg-amber-300/10 disabled:opacity-50"><i class="fa-regular fa-lightbulb mr-1"></i>Reveal a hint (${Math.max(0, 3 - run.hints)} left)</button><button type="button" onclick="checkCampusSudoku()" class="rounded-lg bg-emerald-400 px-4 py-2 text-[10px] font-black text-emerald-950 hover:bg-emerald-300">Check Sudoku</button></div></article><p class="mt-3 text-center text-[10px] text-slate-400">Your best score is saved to this student account on this device.</p>`;
  }

  function setCampusSudokuCell(index, value) {
    if (!run || !run.id.startsWith('sudoku-')) return;
    const config = run.id === 'sudoku-advanced' ? advancedSudokuPuzzle : sudokuPuzzle;
    if (config.givens[index]) return;
    const size = run.id === 'sudoku-advanced' ? 9 : 4;
    const digit = String(value).replace(/[^0-9]/g, '').slice(-1);
    if (digit && (Number(digit) < 1 || Number(digit) > size)) { const cell = view()?.querySelector(`[aria-label="Row ${Math.floor(index / size) + 1}, column ${index % size + 1}"]`); if (cell) cell.value = run.sudokuGrid[index] || ''; return; }
    run.sudokuGrid[index] = digit ? Number(digit) : 0;
    run.hintMessage = '';
  }

  function checkCampusSudoku() {
    if (!run || !run.id.startsWith('sudoku-')) return;
    const config = run.id === 'sudoku-advanced' ? advancedSudokuPuzzle : sudokuPuzzle;
    const size = run.id === 'sudoku-advanced' ? 9 : 4, boxSize = run.id === 'sudoku-advanced' ? 3 : 2;
    const grid = run.sudokuGrid;
    const feedback = document.getElementById('escapeRoomFeedback');
    if (grid.some(value => !value)) { if (feedback) feedback.innerHTML = '<p class="rounded-lg border border-amber-300/30 bg-amber-300/10 p-2 text-amber-100">There are still empty squares. Fill them or use a hint, then check again.</p>'; return; }
    const groups = [];
    for (let i = 0; i < size; i++) {
      groups.push(grid.slice(i * size, i * size + size));
      groups.push(Array.from({ length: size }, (_, row) => grid[row * size + i]));
    }
    for (let boxRow = 0; boxRow < size / boxSize; boxRow++) for (let boxCol = 0; boxCol < size / boxSize; boxCol++) {
      groups.push(Array.from({ length: size }, (_, offset) => grid[(boxRow * boxSize + Math.floor(offset / boxSize)) * size + boxCol * boxSize + offset % boxSize]));
    }
    if (groups.some(group => new Set(group).size !== size)) { run.mistakes++; if (feedback) feedback.innerHTML = `<p class="rounded-lg border border-rose-300/30 bg-rose-400/10 p-2 text-rose-100">Not quite: a row, column, or ${boxSize}×${boxSize} box has a repeated number. Correct it and check again.</p>`; return; }
    if (grid.some((value, index) => value !== config.solution[index])) { run.mistakes++; if (feedback) feedback.innerHTML = '<p class="rounded-lg border border-amber-300/30 bg-amber-300/10 p-2 text-amber-100">The grid follows the Sudoku rules, but some entries do not fit the clues. Review and try again.</p>'; return; }
    finishSudoku();
  }

  function finishSudoku() {
    stopTimer();
    const room = missions.find(item => item.id === run.id);
    const progress = loadProgress(), previous = progress.rooms[room.id] || {};
    const advanced = run.id === 'sudoku-advanced';
    const bonus = run.timed ? Math.ceil(run.remaining / 6) : 0;
    const score = Math.max(50, (advanced ? 700 : 300) - run.hints * (advanced ? 60 : 40) - run.mistakes * 20) + bonus;
    const elapsed = Math.max(1, run.timed ? (run.initialDuration || (advanced ? 900 : 180)) - run.remaining : Math.round((Date.now() - run.startedAt) / 1000));
    const isBest = !previous.cleared || score > Number(previous.bestScore || 0);
    progress.rooms[room.id] = { cleared: true, bestScore: Math.max(score, Number(previous.bestScore || 0)), bestTime: isBest ? formatTime(elapsed) : previous.bestTime || formatTime(elapsed), completedAt: new Date().toISOString() };
    saveProgress(progress); run = null;
    view().innerHTML = `<div class="mx-auto max-w-lg py-8 text-center"><div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-emerald-300/50 bg-emerald-300/10 text-3xl text-emerald-200"><i class="fa-solid fa-check" aria-hidden="true"></i></div><p class="mt-4 text-[10px] font-black uppercase tracking-[.22em] text-emerald-300">Puzzle complete</p><h3 class="mt-1 text-2xl font-black">${advanced ? 'Sudoku Master solved!' : 'Sudoku solved!'}</h3><p class="mt-3 text-2xl font-black text-amber-200">${score} <span class="text-xs">points</span></p><p class="mt-3 rounded-lg border border-slate-700 bg-slate-800 p-3 text-xs text-slate-300">${isBest ? 'New personal best saved!' : `Your best score is ${progress.rooms[room.id].bestScore}.`} ${bonus ? `Includes ${bonus} time bonus points.` : ''}</p><div class="mt-5 flex justify-center gap-2"><button type="button" onclick="renderCampusEscapeRoomHome()" class="rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">Game list</button><button type="button" onclick="startCampusEscapeRoom('${room.id}',false)" class="rounded-lg border border-slate-600 px-4 py-2.5 text-xs font-bold text-white">Play again</button></div></div>`;
  }

  function finishExtraGame(message, baseScore) {
    stopTimer();
    clearTimeout(run?.chessBotWatchdog);
    if (run?.chessWorker) { run.chessWorker.terminate(); run.chessWorker = null; }
    const finished = run, room = missions.find(item => item.id === finished.id);
    const progress = loadProgress(), previous = progress.rooms[room.id] || {};
    const bonus = finished.timed ? Math.ceil(finished.remaining / 6) : 0;
    const score = Math.max(50, baseScore - finished.mistakes * 25) + bonus;
    const elapsed = Math.max(1, finished.timed ? (finished.initialDuration || 180) - finished.remaining : Math.round((Date.now() - finished.startedAt) / 1000));
    const isBest = !previous.cleared || score > Number(previous.bestScore || 0);
    progress.rooms[room.id] = { cleared: true, bestScore: Math.max(score, Number(previous.bestScore || 0)), bestTime: isBest ? formatTime(elapsed) : previous.bestTime || formatTime(elapsed), completedAt: new Date().toISOString() };
    saveProgress(progress); run = null;
    view().innerHTML = `<div class="mx-auto max-w-lg py-8 text-center"><div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-emerald-300/50 bg-emerald-300/10 text-3xl text-emerald-200"><i class="fa-solid fa-trophy" aria-hidden="true"></i></div><p class="mt-4 text-[10px] font-black uppercase tracking-[.22em] text-emerald-300">Challenge cleared</p><h3 class="mt-1 text-2xl font-black">${escapeHtml(room.title)} complete!</h3><p class="mt-3 text-sm text-slate-200">${escapeHtml(message)}</p><p class="mt-3 text-2xl font-black text-amber-200">${score} <span class="text-xs">points</span></p><p class="mt-3 rounded-lg border border-slate-700 bg-slate-800 p-3 text-xs text-slate-300">${isBest ? 'New personal best saved!' : `Your best score is ${progress.rooms[room.id].bestScore}.`}</p><div class="mt-5 flex justify-center gap-2"><button type="button" onclick="renderCampusEscapeRoomHome()" class="rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">Game list</button><button type="button" onclick="startCampusEscapeRoom('${room.id}',false)" class="rounded-lg border border-slate-600 px-4 py-2.5 text-xs font-bold text-white">Play again</button></div></div>`;
  }

  const chess = () => window.CampusChessEngine;
  function createChessPosition() { return chess().initial(); }
  function chessPositionKey(position) { return chess().positionKey(position); }
  function renderChessPuzzle() {
    const engine = chess(), position = run.chessPosition;
    if (!run.chessSide) {
      const clock = run.timed ? `<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">${formatTime(run.remaining)}</strong></span>` : '';
      view().innerHTML = `<div class="mb-4 flex items-center justify-between"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300">← Game list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">Chess Arena · ${escapeHtml((run.difficulty || 'normal').toUpperCase())} bot</p><h3 class="mt-1 text-xl font-black">Choose your color</h3></div>${clock}</div><div class="mx-auto max-w-lg rounded-2xl border border-slate-700 bg-slate-800 p-5 text-center"><p class="text-sm text-slate-200">You control one side. The chess bot plays the other. Change its strength in the game list.</p><div class="mt-5 grid gap-3 sm:grid-cols-2"><button onclick="chooseCampusChessSide('w')" class="min-h-16 rounded-xl border border-amber-200/50 bg-amber-100 px-4 py-4 text-left font-black text-slate-900"><span class="block text-3xl">♔</span>Play White <small class="mt-1 block font-medium">You move first</small></button><button onclick="chooseCampusChessSide('b')" class="min-h-16 rounded-xl border border-slate-500 bg-slate-950 px-4 py-4 text-left font-black text-white"><span class="block text-3xl">♚</span>Play Black <small class="mt-1 block font-medium">Bot moves first</small></button></div><p class="mt-4 text-[10px] text-slate-400">Tap a color to start. The bot responds automatically after every move. Castling, promotion, checkmate and draws are supported.</p></div>`;
      return;
    }
    const status = engine.status(position, run.chessRepetitions);
    if (status.over) { finishExtraGame(status.result, status.winner ? 900 : 250); return; }
    const botTurn = position.turn !== run.chessSide;
    const legal = engine.legalMoves(position), destinations = new Set(legal.filter(move => move.from === run.chessSelected).map(move => move.to));
    const glyph = { K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙', k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' };
    const board = Array.from({ length:64 }, (_, viewIndex) => {
      const index = run.chessFlipped ? 63 - viewIndex : viewIndex, row = Math.floor(index / 8), col = index % 8;
      const piece = position.board[index], light = (row + col) % 2 === 0, selected = run.chessSelected === index, target = destinations.has(index);
      return `<button type="button" ${botTurn || run.chessThinking ? 'disabled' : ''} onclick="selectCampusChessSquare(${index})" aria-label="${piece ? `Select ${piece} at ` : ''}${engine.squareName(index)}" class="relative aspect-square min-w-0 ${light ? 'bg-white text-slate-950' : 'bg-black text-white'} ${selected ? 'z-10 ring-4 ring-inset ring-amber-400' : ''} ${target ? (piece ? 'ring-4 ring-inset ring-rose-400' : 'after:absolute after:h-3 after:w-3 after:rounded-full after:bg-emerald-600/70') : ''} text-3xl sm:text-5xl disabled:cursor-wait">${glyph[piece] || ''}<span class="absolute bottom-0.5 left-1 text-[8px] font-black opacity-70">${col === 0 ? 8 - row : ''}</span><span class="absolute bottom-0.5 right-1 text-[8px] font-black opacity-70">${row === 7 ? 'abcdefgh'[col] : ''}</span></button>`;
    }).join('');
    const clock = run.timed ? `<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">${formatTime(run.remaining)}</strong></span>` : '';
    const promotion = run.chessPending ? `<div class="mt-3 flex items-center justify-center gap-2"><span class="text-xs">Promote to:</span>${['q','r','b','n'].map(piece => `<button class="rounded-lg bg-slate-700 px-3 py-2 text-xl" onclick="chooseCampusChessPromotion('${piece}')">${glyph[position.turn === 'w' ? piece.toUpperCase() : piece]}</button>`).join('')}</div>` : '';
    view().innerHTML = `<div class="mb-4 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white">← Game list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">Chess Arena · ${escapeHtml((run.difficulty || 'normal').toUpperCase())} bot</p><h3 class="mt-1 text-xl font-black">You are ${run.chessSide === 'w' ? 'White' : 'Black'}</h3></div>${clock}</div><div class="mx-auto max-w-md"><div class="mb-2 flex items-center justify-between gap-2"><p class="text-sm font-bold text-amber-100">${botTurn ? (run.chessThinking ? 'Bot is thinking…' : 'Bot to move') : 'Your move'} · ${position.turn === 'w' ? 'White' : 'Black'} to move${status.check ? ' · CHECK!' : ''}</p><div class="flex gap-2">${run.chessBotFailed ? '<button onclick="retryCampusChessBot()" class="rounded-lg border border-amber-300 px-2 py-1 text-[10px]">Retry bot</button>' : ''}<button onclick="flipCampusChessBoard()" class="rounded-lg border border-slate-600 px-2 py-1 text-[10px]">Flip</button><button onclick="restartCampusChess()" class="rounded-lg border border-slate-600 px-2 py-1 text-[10px]">Restart</button></div></div><div class="grid grid-cols-8 overflow-hidden rounded-lg border-2 border-amber-300 shadow-xl" role="group" aria-label="Chess board">${board}</div>${promotion}<p class="mt-3 min-h-6 text-center text-xs text-amber-100" aria-live="polite">${escapeHtml(run.chessMessage || 'Tap one of your pieces, then tap a highlighted legal square.')}</p><p class="mt-2 rounded-lg border border-slate-700 bg-slate-800/70 p-2 text-center text-[10px] text-slate-300">Tap a piece, then a highlighted square to move. Green dots show legal moves; the bot replies automatically. ${run.chessLastMove ? `Last move: ${escapeHtml(run.chessLastMove)} · ` : ''}Use Flip to rotate the board or Restart to choose a color again.</p></div>`;
    if (botTurn && !run.chessThinking && !run.chessBotFailed) queueCampusChessBotMove();
  }
  function chooseCampusChessSide(side) { if (run?.id !== 'chess-arena' || !['w','b'].includes(side)) return; run.chessSide=side; run.chessFlipped=side==='b'; run.chessMessage=side==='b'?'The bot is opening as White.':'You are White. Make the first move.'; renderChessPuzzle(); }
  function queueCampusChessBotMove() {
    if (run?.id !== 'chess-arena' || run.chessThinking || !run.chessSide) return;
    run.chessThinking=true; run.chessMessage='The bot is searching for a move…';
    renderChessPuzzle();
    const activeRun=run;
    setTimeout(() => {
      if (run !== activeRun || run.id !== 'chess-arena') return;
      let worker;
      try { worker=new Worker('/assets/campus-chess-bot-worker.js'); }
      catch (_) { run.chessWorker=null; runCampusChessBotFallback(activeRun); return; }
      run.chessWorker=worker;
      worker.onmessage=event=>{ if(run!==activeRun)return;clearTimeout(run.chessBotWatchdog);worker.terminate();run.chessWorker=null;const move=event.data?.move;if(!move){run.chessThinking=false;run.chessMessage=event.data?.error||'The chess bot is choosing a quick legal move…';runCampusChessBotFallback(activeRun);return;}run.chessThinking=false;playCampusChessMove(move); };
      worker.onerror=()=>{if(run!==activeRun)return;clearTimeout(run.chessBotWatchdog);worker.terminate();run.chessWorker=null;runCampusChessBotFallback(activeRun);};
      run.chessBotWatchdog=setTimeout(()=>{if(run!==activeRun||!run.chessThinking)return;if(run.chessWorker){run.chessWorker.terminate();run.chessWorker=null;}runCampusChessBotFallback(activeRun);},2600);
      const strength = { easy:{maxDepth:1,timeMs:120}, normal:{maxDepth:2,timeMs:350}, hard:{maxDepth:3,timeMs:900} }[activeRun.difficulty] || {maxDepth:2,timeMs:350};
      try { worker.postMessage({position:run.chessPosition,...strength}); }
      catch (_) { worker.terminate();run.chessWorker=null;runCampusChessBotFallback(activeRun); }
    },40);
  }
  function runCampusChessBotFallback(activeRun) {
    if (run !== activeRun || run.id !== 'chess-arena') return;
    run.chessThinking = true; run.chessMessage = 'The bot is switching to a quick move…'; renderChessPuzzle();
    setTimeout(()=>{
      if(run!==activeRun||run.id!=='chess-arena')return;
      try { const moves=chess().legalMoves(run.chessPosition);const move=moves[0]||null;run.chessThinking=false;if(move){playCampusChessMove(move);return;}renderChessPuzzle(); }
      catch(_){run.chessThinking=false;run.chessBotFailed=true;run.chessMessage='The bot could not find a legal move. Tap Retry bot or restart the game.';renderChessPuzzle();}
    },30);
  }
  function retryCampusChessBot() { if(run?.id!=='chess-arena')return;run.chessBotFailed=false;run.chessThinking=false;queueCampusChessBotMove();renderChessPuzzle(); }
  function selectCampusChessSquare(index) {
    if (run?.id !== 'chess-arena' || run.chessPending || run.chessThinking || !run.chessSide || run.chessPosition.turn !== run.chessSide) return;
    const engine = chess(), position = run.chessPosition, moves = engine.legalMoves(position);
    const move = moves.find(item => item.from === run.chessSelected && item.to === index);
    if (move) { if (move.promotion) { run.chessPending = move; run.chessMessage = 'Choose a promotion piece.'; renderChessPuzzle(); return; } playCampusChessMove(move); return; }
    const piece = position.board[index], isOwnPiece = piece && (position.turn === 'w' ? piece === piece.toUpperCase() : piece === piece.toLowerCase());
    if (isOwnPiece) { run.chessSelected = index; run.chessMessage = 'Choose one of the highlighted legal squares.'; }
    else { run.chessSelected = -1; run.chessMessage = 'That square is not a legal move.'; }
    renderChessPuzzle();
  }
  function chooseCampusChessPromotion(type) {
    if (!run?.chessPending) return;
    const move = { ...run.chessPending, promotion: run.chessPosition.turn === 'w' ? type.toUpperCase() : type };
    run.chessPending = null; playCampusChessMove(move);
  }
  function playCampusChessMove(move) {
    clearTimeout(run.chessBotWatchdog);
    if(run.chessWorker){run.chessWorker.terminate();run.chessWorker=null;}run.chessThinking=false;
    const engine = chess(), before = run.chessPosition;
    run.chessLastMove = engine.notation(before, move); run.chessPosition = engine.apply(before, move); run.chessSelected = -1;
    const positionKey = engine.positionKey(run.chessPosition);
    run.chessRepetitions[positionKey] = (run.chessRepetitions[positionKey] || 0) + 1;
    run.chessMessage = `${run.chessPosition.turn === 'w' ? 'White' : 'Black'} to move.`;
    renderChessPuzzle();
  }
  function restartCampusChess() {
    if (run?.id !== 'chess-arena') return;
    clearTimeout(run.chessBotWatchdog);
    if(run.chessWorker){run.chessWorker.terminate();run.chessWorker=null;}
    stopTimer(); run.chessPosition = createChessPosition(); run.chessSelected = -1; run.chessPending = null; run.chessFlipped = false;
    run.chessSide = null; run.chessThinking=false; run.chessBotFailed=false; run.chessMessage = 'Choose your side. The chess bot plays the other color.';
    run.chessRepetitions = { [chessPositionKey(run.chessPosition)]: 1 }; run.chessLastMove = '';
    run.remaining = run.initialDuration; run.startedAt = Date.now(); renderChessPuzzle(); if (run.timed) startTimer();
  }
  function flipCampusChessBoard() { if (!run || run.id !== 'chess-arena') return; run.chessFlipped = !run.chessFlipped; renderChessPuzzle(); }

  function knightDestinations(index) {
    const row = Math.floor(index / 8), col = index % 8;
    return [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].map(([dr,dc]) => [row+dr,col+dc]).filter(([r,c]) => r>=0&&r<8&&c>=0&&c<8).map(([r,c]) => r*8+c);
  }
  function renderKnightsTour() {
    const path = run.knightPath, current = path[path.length-1], visited = new Set(path), moves = knightDestinations(current).filter(index => !visited.has(index));
    const squares = Array.from({length:64},(_,index) => {
      const row=Math.floor(index/8),col=index%8,seen=visited.has(index),legal=moves.includes(index);
      return `<button onclick="selectCampusKnightTourSquare(${index})" aria-label="${'abcdefgh'[col]}${8-row}${seen?' visited':''}" class="relative aspect-square text-lg font-black sm:text-2xl ${(row+col)%2?'bg-emerald-800':'bg-amber-100 text-slate-900'} ${index===current?'ring-4 ring-inset ring-amber-400':''} ${legal?'text-emerald-300':''}">${index===current?'♞':seen?path.indexOf(index)+1:legal?'•':''}</button>`;
    }).join('');
    const clock=run.timed?`<span class="rounded-lg bg-rose-400/10 px-3 py-2 text-xs text-rose-100" id="escapeRoomTimer">${formatTime(run.remaining)}</span>`:'';
    view().innerHTML=`<div class="mb-4 flex items-center justify-between"><div><button onclick="quitCampusEscapeRoom()" class="mb-2 text-xs text-slate-300">← Game list</button><p class="text-[9px] font-black uppercase tracking-widest text-amber-300">Advanced planning</p><h3 class="text-xl font-black">Knight’s Tour</h3></div>${clock}</div><div class="mx-auto max-w-md"><div class="mb-2 flex justify-between text-xs"><span>Visited <b>${path.length}</b> / 64</span><button onclick="restartCampusKnightTour()" class="rounded border border-slate-600 px-2 py-1">Restart</button></div><div class="grid grid-cols-8 overflow-hidden rounded-lg border-2 border-amber-300">${squares}</div><p class="mt-3 min-h-6 text-center text-xs text-amber-100" aria-live="polite">${escapeHtml(run.knightMessage)}</p><p class="text-center text-[10px] text-slate-400">Start at d4. Each move must be an L-shaped knight move; visit each square once.</p></div>`;
  }
  function selectCampusKnightTourSquare(index) {
    if (run?.id !== 'knights-tour') return;
    const path=run.knightPath,current=path[path.length-1];
    if(path.includes(index)){run.knightMessage='That square is already visited. Choose another move.';renderKnightsTour();return;}
    if(!knightDestinations(current).includes(index)){run.knightMessage='That is not a legal knight move. Choose a reachable square.';run.mistakes++;renderKnightsTour();return;}
    path.push(index); const remaining=knightDestinations(index).filter(square=>!path.includes(square)).length;
    run.knightMessage=path.length===64?'All squares visited!':remaining===0?'No unvisited moves remain. Restart and plan a new route.':'Good move. Look ahead so the knight does not get trapped.';
    if(path.length===64){finishExtraGame('You completed the full 64-square Knight’s Tour.',1200);return;} renderKnightsTour();
  }
  function restartCampusKnightTour() { if(run?.id!=='knights-tour')return;stopTimer();run.knightPath=[35];run.knightMessage='Start at d4. Visit every square once.';run.mistakes=0;run.remaining=run.initialDuration;run.startedAt=Date.now();renderKnightsTour();if(run.timed)startTimer(); }

  function renderCodebreaker() {
    const rows=run.codeGuesses.map(guess=>`<li class="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2"><span class="font-mono tracking-[.3em]">${escapeHtml(guess.guess.join(''))}</span><span class="text-[10px] text-cyan-100">${guess.exact} exact · ${guess.misplaced} misplaced</span></li>`).join('');
    const over=run.codeGuesses.length>=8,clock=run.timed?`<span class="rounded-lg bg-rose-400/10 px-3 py-2 text-xs text-rose-100" id="escapeRoomTimer">${formatTime(run.remaining)}</span>`:'';
    const inputs=Array.from({length:5},(_,i)=>`<input id="cipherGuess${i}" type="number" min="1" max="8" inputmode="numeric" class="w-12 rounded-lg border border-slate-600 bg-slate-950 p-2 text-center text-lg font-bold text-white" aria-label="Code digit ${i+1}">`).join('');
    view().innerHTML=`<div class="mb-4 flex items-center justify-between"><div><button onclick="quitCampusEscapeRoom()" class="mb-2 text-xs text-slate-300">← Game list</button><p class="text-[9px] font-black uppercase tracking-widest text-amber-300">Codebreaking</p><h3 class="text-xl font-black">Cipher Mastermind</h3></div>${clock}</div><p class="mb-3 text-xs text-slate-300">Crack five unique digits (1–8). Exact means right digit and place; misplaced means right digit, wrong place. Eight tries.</p><div class="mx-auto max-w-md rounded-xl border border-slate-700 bg-slate-800 p-4"><p class="mb-2 text-[10px] uppercase tracking-widest text-slate-400">Attempts · ${run.codeGuesses.length} / 8</p><ol class="grid gap-2">${rows}</ol><p class="mt-3 min-h-5 text-xs text-amber-100" aria-live="polite">${escapeHtml(run.codeMessage)}</p>${!over?`<div class="mt-3 flex justify-center gap-2">${inputs}</div><button onclick="submitCampusCodeGuess()" class="mt-3 w-full rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">Submit guess</button>`:`<p class="mt-3 text-center text-sm font-bold text-rose-200">The code was ${run.secretCode.join('')}.</p><button onclick="startCampusEscapeRoom('cipher-mastermind',${run.timed})" class="mt-3 w-full rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">New code</button>`}</div>`;
  }
  function submitCampusCodeGuess() {
    if(run?.id!=='cipher-mastermind'||run.codeGuesses.length>=8)return;
    const guess=Array.from({length:5},(_,i)=>Number(document.getElementById('cipherGuess'+i)?.value));
    if(guess.some(n=>!Number.isInteger(n)||n<1||n>8)||new Set(guess).size!==5){run.codeMessage='Enter five different digits from 1 through 8.';renderCodebreaker();return;}
    const exact=guess.reduce((count,digit,i)=>count+(digit===run.secretCode[i]?1:0),0),misplaced=guess.filter((digit,i)=>digit!==run.secretCode[i]&&run.secretCode.includes(digit)).length;
    run.codeGuesses.push({guess,exact,misplaced});
    if(exact===5){finishExtraGame('You cracked the five-digit code in '+run.codeGuesses.length+' guesses.',Math.max(300,1000-run.codeGuesses.length*70));return;}
    run.codeMessage=run.codeGuesses.length>=8?'No attempts remain. Start a new code and try again.':'Use the clue counts to narrow down your next guess.';renderCodebreaker();
  }

  function renderMemoryMatch() {
    const matched = run.memoryMatched || [], flips = run.memoryFlips || [], master = run.id === 'memory-master', pairCount = run.memoryDeck.length / 2;
    const cards = run.memoryDeck.map((symbol, index) => {
      const visible = matched.includes(index) || flips.includes(index);
      return `<button type="button" onclick="flipCampusMemoryCard(${index})" aria-label="${visible ? `Card ${index + 1}: ${symbol}` : `Reveal card ${index + 1}`}" ${matched.includes(index) || run.memoryLock ? 'disabled' : ''} class="aspect-square rounded-xl border ${matched.includes(index) ? 'border-emerald-300 bg-emerald-500/20' : visible ? 'border-amber-300 bg-slate-700' : 'border-slate-600 bg-slate-950 hover:border-amber-300'} text-2xl sm:text-3xl">${visible ? symbol : '?'}</button>`;
    }).join('');
    const clock = run.timed ? `<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">${formatTime(run.remaining)}</strong></span>` : '';
    view().innerHTML = `<div class="mb-4 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white">← Game list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">Visual memory</p><h3 class="mt-1 text-xl font-black">${master ? 'Memory Master' : 'Memory Match'}</h3></div><div class="flex gap-2"><span class="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-center text-cyan-100"><small class="block text-[8px] uppercase">Moves</small><strong>${run.memoryMoves || 0}</strong></span>${clock}</div></div><p class="mb-3 text-xs text-slate-300">Find all ${pairCount} pairs. Fewer moves earn a higher score.</p><div class="mx-auto grid ${master ? 'max-w-lg grid-cols-6' : 'max-w-sm grid-cols-4'} gap-2" role="group" aria-label="Memory match cards">${cards}</div><p class="mt-3 min-h-6 text-center text-xs text-amber-100" aria-live="polite">${matched.length / 2} of ${pairCount} pairs found.</p>`;
  }

  function flipCampusMemoryCard(index) {
    if (!['memory-match', 'memory-master'].includes(run?.id) || !Number.isInteger(index) || run.memoryLock) return;
    run.memoryMatched ||= []; run.memoryFlips ||= []; run.memoryMoves ||= 0;
    if (run.memoryMatched.includes(index) || run.memoryFlips.includes(index)) return;
    run.memoryFlips.push(index);
    if (run.memoryFlips.length < 2) { renderMemoryMatch(); return; }
    run.memoryMoves++;
    const [first, second] = run.memoryFlips;
    if (run.memoryDeck[first] === run.memoryDeck[second]) {
      run.memoryMatched.push(first, second); run.memoryFlips = [];
      if (run.memoryMatched.length === run.memoryDeck.length) { finishExtraGame(`All ${run.memoryDeck.length / 2} pairs found in ${run.memoryMoves} moves.`, Math.max(100, (run.id === 'memory-master' ? 900 : 450) - Math.max(0, run.memoryMoves - (run.id === 'memory-master' ? 12 : 8)) * 12)); return; }
      renderMemoryMatch(); return;
    }
    run.memoryLock = true; renderMemoryMatch();
    const activeRun = run;
    setTimeout(() => { if (run !== activeRun) return; run.memoryFlips = []; run.memoryLock = false; renderMemoryMatch(); }, 700);
  }

  function renderMemorySequence() {
    const pads = [1, 2, 3, 4].map(number => `<button type="button" onclick="pressCampusMemorySequence(${number})" ${!run.sequenceShown || run.sequencePreviewing || !run.lives ? 'disabled' : ''} class="aspect-square rounded-2xl border-2 ${run.sequencePreviewing && run.sequence[run.sequencePreviewIndex] === number ? 'border-white bg-amber-300 text-slate-950' : 'border-white/20 bg-indigo-700 text-white hover:bg-indigo-600'} text-3xl font-black disabled:opacity-60">${number}</button>`).join('');
    const clock = run.timed ? `<span class="rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-center text-rose-100"><small class="block text-[8px] uppercase">Time left</small><strong id="escapeRoomTimer">${formatTime(run.remaining)}</strong></span>` : '';
    view().innerHTML = `<div class="mb-4 flex flex-wrap items-center justify-between gap-3"><div><button type="button" onclick="quitCampusEscapeRoom()" class="mb-2 text-[10px] font-semibold text-slate-300 hover:text-white">← Game list</button><p class="text-[9px] font-black uppercase tracking-[.2em] text-amber-300">Working memory</p><h3 class="mt-1 text-xl font-black">Sequence Recall</h3></div>${clock}</div><div class="mx-auto max-w-sm rounded-2xl border border-slate-700 bg-slate-800 p-4 text-center"><div class="flex items-center justify-center gap-2"><span class="rounded-lg bg-slate-700 px-3 py-2 text-xs font-bold text-amber-100">Step ${Math.min(run.sequenceStep + 1, run.sequence.length)} / ${run.sequence.length}</span><span class="rounded-lg bg-rose-400/10 px-3 py-2 text-xs font-bold text-rose-100">${'♥'.repeat(run.lives)}${'♡'.repeat(3 - run.lives)}</span></div><p class="mt-4 min-h-10 text-sm text-slate-300" aria-live="polite">${run.sequencePreviewing ? 'Watch the highlighted numbers…' : run.sequenceShown ? 'Your turn: repeat the sequence.' : escapeHtml(run.sequenceMessage || 'Memorize the pattern, then repeat it.')}</p><button type="button" onclick="showCampusMemorySequence()" ${run.sequencePreviewing || run.sequenceShown || !run.lives ? 'hidden' : ''} class="rounded-lg border border-amber-300/40 px-3 py-2 text-[10px] font-bold text-amber-100 hover:bg-amber-300/10">${run.sequenceAttempts ? 'Replay pattern' : 'Show pattern'}</button><div class="mx-auto mt-4 grid max-w-xs grid-cols-2 gap-3">${pads}</div>${run.lives ? '' : '<button type="button" onclick="startCampusEscapeRoom(\'sequence-recall\',false)" class="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-xs font-black text-slate-950">Try again</button>'}</div>`;
  }

  function showCampusMemorySequence() {
    if (run?.id !== 'sequence-recall' || run.sequencePreviewing || run.sequenceShown || !run.lives) return;
    run.sequencePreviewing = true; run.sequencePreviewIndex = -1; run.sequenceAttempts = (run.sequenceAttempts || 0) + 1; renderMemorySequence();
    const activeRun = run;
    run.sequence.forEach((_, index) => setTimeout(() => {
      if (run !== activeRun) return;
      run.sequencePreviewIndex = index; renderMemorySequence();
      setTimeout(() => {
        if (run !== activeRun) return;
        if (index === run.sequence.length - 1) { run.sequencePreviewing = false; run.sequenceShown = true; run.sequencePreviewIndex = -1; renderMemorySequence(); }
      }, 360);
    }, index * 720));
  }

  function pressCampusMemorySequence(number) {
    if (run?.id !== 'sequence-recall' || !run.sequenceShown || run.sequencePreviewing) return;
    if (number !== run.sequence[run.sequenceStep]) {
      run.mistakes++; run.lives--; run.sequenceStep = 0; run.sequenceShown = false; run.sequenceMessage = run.lives ? 'Not quite. Replay the pattern and try again.' : 'No retries left.'; renderMemorySequence(); return;
    }
    run.sequenceStep++;
    if (run.sequenceStep >= run.sequence.length) { finishExtraGame('You repeated all eight symbols correctly.', Math.max(100, 500 - run.mistakes * 60)); return; }
    renderMemorySequence();
  }

  function answerCampusEscapeRoom(index) {
    if (!run || run.answered) return;
    if (run.id.startsWith('sudoku-')) { checkCampusSudoku(); return; }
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
    if (run.id.startsWith('sudoku-')) {
      const config = run.id === 'sudoku-advanced' ? advancedSudokuPuzzle : sudokuPuzzle;
      const size = run.id === 'sudoku-advanced' ? 9 : 4;
      if (run.hints >= 3) return;
      const empty = run.sudokuGrid.findIndex((value, index) => !value && !config.givens[index]);
      if (empty < 0) return;
      run.sudokuGrid[empty] = config.solution[empty];
      run.hints++;
      run.hintMessage = `Hint ${run.hints}: row ${Math.floor(empty / size) + 1}, column ${(empty % size) + 1} is ${config.solution[empty]}.`;
      renderSudokuPuzzle();
      return;
    }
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
    clearTimeout(run?.chessBotWatchdog);
    if (run?.chessWorker) { run.chessWorker.terminate(); run.chessWorker = null; }
    run = null;
    const root = view();
    if (root) root.innerHTML = '<div class="mx-auto max-w-lg py-8 text-center"><span class="text-4xl text-rose-200"><i class="fa-regular fa-clock" aria-hidden="true"></i></span><h3 class="mt-3 text-xl font-black">Time is up!</h3><p class="mt-2 text-xs text-slate-300">Try relaxed mode or give the timed challenge another go. Your best scores are safe.</p><button type="button" onclick="renderCampusEscapeRoomHome()" class="mt-5 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950">Back to rooms</button></div>';
  }

  function quitCampusEscapeRoom() { stopTimer(); clearTimeout(run?.chessBotWatchdog); if (run?.chessWorker) run.chessWorker.terminate(); run = null; renderHome(); }
  function openCampusEscapeRoom() {
    if (currentSessionRole !== 'student' || !currentSessionUserId) return;
    document.getElementById('studentSkillLearnerSection')?.classList.add('hidden');
    window.closeStudentCampusHub?.();
    panel()?.classList.remove('hidden');
    renderHome();
  }
  function closeCampusEscapeRoom() { stopTimer(); clearTimeout(run?.chessBotWatchdog); if (run?.chessWorker) { run.chessWorker.terminate(); run.chessWorker = null; run.chessThinking = false; } panel()?.classList.add('hidden'); }

  window.openCampusEscapeRoom = openCampusEscapeRoom;
  window.closeCampusEscapeRoom = closeCampusEscapeRoom;
  window.startCampusEscapeRoom = startCampusEscapeRoom;
  window.answerCampusEscapeRoom = answerCampusEscapeRoom;
  window.revealCampusEscapeHint = revealCampusEscapeHint;
  window.continueCampusEscapeRoom = continueCampusEscapeRoom;
  window.setCampusSudokuCell = setCampusSudokuCell;
  window.checkCampusSudoku = checkCampusSudoku;
  window.selectCampusChessSquare = selectCampusChessSquare;
  window.chooseCampusChessSide = chooseCampusChessSide;
  window.retryCampusChessBot = retryCampusChessBot;
  window.chooseCampusChessPromotion = chooseCampusChessPromotion;
  window.restartCampusChess = restartCampusChess;
  window.flipCampusChessBoard = flipCampusChessBoard;
  window.selectCampusKnightTourSquare = selectCampusKnightTourSquare;
  window.restartCampusKnightTour = restartCampusKnightTour;
  window.submitCampusCodeGuess = submitCampusCodeGuess;
  window.flipCampusMemoryCard = flipCampusMemoryCard;
  window.showCampusMemorySequence = showCampusMemorySequence;
  window.pressCampusMemorySequence = pressCampusMemorySequence;
  window.quitCampusEscapeRoom = quitCampusEscapeRoom;
  window.renderCampusEscapeRoomHome = renderHome;
  window.setCampusGameDifficulty = setCampusGameDifficulty;
})();
