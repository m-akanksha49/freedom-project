const cardsArray = [
  { name: "gandhi", img: "images/Gandhi_smiling.jpg" },
  { name: "bhagat", img: "images/Bhagat_Singh_1929.jpg" },
  { name: "bose", img: "images/Subhas_Bose_NYM.jpg" },
  { name: "lakshmi", img: "images/Rani_Lakshmibai.jpg" },
  { name: "sardar", img: "images/Sardar_patel.jpg" },
  { name: "nehru", img: "images/Jawaharlal_Nehru_1947.jpg" }
];


let moves = 0;
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

let board = document.getElementById('gameBoard');
let scoreDisplay = document.getElementById('score');

function shuffle(array) {
  return array.concat(array).sort(() => 0.5 - Math.random());
}

let gameCards = [];

function createBoard() {
  gameCards = shuffle(cardsArray);
  board.innerHTML = '';
  gameCards.forEach((card, index) => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    cardElement.dataset.name = card.name;
    cardElement.innerHTML = `
      <div class="card-inner">
        <div class="card-front">🧠 Match Me!</div>
        <div class="card-back"><img src="${card.img}" alt="${card.name}" /></div>
      </div>`;
    board.appendChild(cardElement);
    cardElement.addEventListener('click', flipCard);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  scoreDisplay.innerText = `Moves: ${moves}`;
  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.dataset.name === secondCard.dataset.name;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  resetBoard();

  if (document.querySelectorAll('.card.flip').length === cardsArray.length * 2) {
    celebrate();
  }
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function resetGame() {
  moves = 0;
  scoreDisplay.innerText = 'Moves: 0';
  createBoard();
}

function celebrate() {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

createBoard();
