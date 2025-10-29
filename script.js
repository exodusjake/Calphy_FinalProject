// Simple multiple-choice quiz implementation
const quizEl = document.getElementById('quiz');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const resultEl = document.getElementById('result');

// Questions: edit or extend these as needed.
const questions = [
  {
    q: 'What is the SI unit of force?',
    choices: ['Newton', 'Pascal', 'Joule', 'Watt'],
    correct: 0
  },
  {
    q: 'Which law explains action and reaction?',
    choices: ['Newton 1st law', 'Newton 2nd law', 'Newton 3rd law', 'Law of conservation of energy'],
    correct: 2
  },
  {
    q: 'What is the value of acceleration due to gravity (approx) on Earth?',
    choices: ['9.8 m/s^2', '1.6 m/s^2', '3.7 m/s^2', '0 m/s^2'],
    correct: 0
  },
  {
    q: 'Which quantity is scalar?',
    choices: ['Velocity', 'Force', 'Speed', 'Acceleration'],
    correct: 2
  },
  {
    q: 'Work is measured in which unit?',
    choices: ['Newton', 'Joule', 'Watt', 'Pascal'],
    correct: 1
  }
];

let userAnswers = new Array(questions.length).fill(null);

function renderQuiz(){
  quizEl.innerHTML = '';
  questions.forEach((qs, i) => {
    const qdiv = document.createElement('div');
    qdiv.className = 'question';
    const qtitle = document.createElement('div');
    qtitle.textContent = `${i+1}. ${qs.q}`;
    qdiv.appendChild(qtitle);

    const choices = document.createElement('div');
    choices.className = 'choices';

    qs.choices.forEach((c, idx) => {
      const cbtn = document.createElement('div');
      cbtn.className = 'choice';
      cbtn.textContent = c;
      cbtn.dataset.q = i;
      cbtn.dataset.choice = idx;
      cbtn.addEventListener('click', () => selectChoice(i, idx));
      if(userAnswers[i] === idx) cbtn.classList.add('selected');
      choices.appendChild(cbtn);
    });

    qdiv.appendChild(choices);
    quizEl.appendChild(qdiv);
  });
}

function selectChoice(qIndex, choiceIndex){
  userAnswers[qIndex] = choiceIndex;
  // update UI
  const qdiv = quizEl.children[qIndex];
  const choiceEls = qdiv.querySelectorAll('.choice');
  choiceEls.forEach(el => el.classList.remove('selected'));
  choiceEls[choiceIndex].classList.add('selected');
}

function gradeQuiz(){
  let score = 0;
  questions.forEach((qs, i) => {
    if(userAnswers[i] === qs.correct) score++;
  });
  return score;
}

submitBtn.addEventListener('click', () => {
  // ensure all answered
  const unanswered = userAnswers.some(a => a === null);
  if(unanswered){
    if(!confirm('Some questions are unanswered. Submit anyway?')) return;
  }
  const score = gradeQuiz();
  resultEl.classList.remove('hidden');
  resultEl.textContent = `You scored ${score} / ${questions.length}`;
  submitBtn.classList.add('hidden');
  restartBtn.classList.remove('hidden');
});

restartBtn.addEventListener('click', () => {
  userAnswers = new Array(questions.length).fill(null);
  renderQuiz();
  resultEl.classList.add('hidden');
  submitBtn.classList.remove('hidden');
  restartBtn.classList.add('hidden');
});

// initial render
renderQuiz();
