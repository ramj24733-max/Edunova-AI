const form = document.getElementById('askForm');
const input = document.getElementById('userInput');
const answer = document.getElementById('answer');

function localTip(question) {
  const q = question.toLowerCase();
  if (q.includes('fraction')) return 'Imagine a pizza cut into equal slices: the bottom number tells how many slices there are, and the top number tells how many you have. For example, 3/4 means 3 of 4 equal pieces.';
  if (q.includes('plant') || q.includes('food')) return 'Plants make food through photosynthesis. Their leaves use sunlight to combine water from the roots and carbon dioxide from the air, making sugar and releasing oxygen.';
  if (q.includes('season') || q.includes('earth')) return 'Earth is tilted as it travels around the Sun. When your half of Earth tilts toward the Sun, days are longer and sunlight is more direct: that brings summer.';
  return 'Try splitting your question into smaller parts. What do you already know? What is the tricky word or idea? Start with one clue, then test it with an example.';
}

async function ask(question) {
  answer.hidden = false;
  answer.innerHTML = '<strong>Eiki is thinking…</strong><p>Putting the idea into a simple explanation.</p>';
  if (!window.EDUNOVA_API_URL) {
    answer.innerHTML = `<strong>Let’s learn together</strong><p>${localTip(question)}</p><p class="setup-hint">For answers to any question, connect the free AI helper using the setup guide in <code>cloudflare-worker/README.md</code>.</p>`;
    return;
  }
  try {
    const response = await fetch(window.EDUNOVA_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) });
    if (!response.ok) throw new Error('The helper is taking a break. Try again in a moment.');
    const data = await response.json();
    const safeText = document.createElement('p'); safeText.textContent = data.answer;
    answer.replaceChildren();
    const title = document.createElement('strong'); title.textContent = 'Here’s a simple explanation';
    answer.append(title, safeText);
  } catch (error) {
    answer.innerHTML = `<strong>AI helper unavailable</strong><p>${error.message || 'Check the connection and try again.'}</p>`;
  }
}
form.addEventListener('submit', (event) => { event.preventDefault(); const question = input.value.trim(); if (!question) { answer.hidden = false; answer.innerHTML = '<strong>What are you wondering about?</strong><p>Type a question above, or tap an idea to get started.</p>'; return; } ask(question); });
document.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () => { input.value = button.dataset.question; ask(input.value); input.focus(); }));

const questions = [
  { q: 'Which part of a plant takes in most of the sunlight?', options: ['Roots', 'Leaves', 'Flowers'], answer: 1, fact: 'Leaves capture sunlight to help the plant make food.' },
  { q: 'What is 3/4 of 20?', options: ['5', '12', '15'], answer: 2, fact: 'One quarter of 20 is 5, so three quarters is 5 × 3 = 15.' },
  { q: 'Which planet is known as the Red Planet?', options: ['Mars', 'Venus', 'Jupiter'], answer: 0, fact: 'Iron-rich dust gives Mars its reddish color.' },
  { q: 'A book has 120 pages. You read 30. What fraction did you read?', options: ['1/2', '1/4', '3/4'], answer: 1, fact: '30 out of 120 is 30/120, which simplifies to 1/4.' },
  { q: 'What do bees help many flowers do?', options: ['Make seeds', 'Grow roots', 'Change color'], answer: 0, fact: 'Bees move pollen between flowers, helping plants make seeds.' }
];
let gameIndex = 0, points = 0, answered = false;
const gameQ = document.getElementById('game-question'), gameOptions = document.getElementById('game-options'), feedback = document.getElementById('game-feedback'), next = document.getElementById('next-question');
function drawQuestion() {
  answered = false;
  if (gameIndex >= questions.length) gameIndex = 0;
  const item = questions[gameIndex]; gameQ.textContent = item.q; feedback.textContent = ''; next.hidden = true; gameOptions.replaceChildren();
  item.options.forEach((option, i) => { const b = document.createElement('button'); b.className = 'game-option'; b.textContent = option; b.addEventListener('click', () => { if (answered) return; answered = true; const correct = i === item.answer; if (correct) points += 10; document.getElementById('score').textContent = `⭐ ${points} points`; b.classList.add(correct ? 'correct' : 'incorrect'); feedback.textContent = `${correct ? 'Nice work! ✨' : 'Good try!'} ${item.fact}`; next.hidden = false; }); gameOptions.append(b); });
}
next.addEventListener('click', () => { gameIndex++; drawQuestion(); });
drawQuestion();
