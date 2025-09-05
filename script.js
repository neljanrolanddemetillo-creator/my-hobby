// DOM Elements
const textParagraph = document.getElementById('textParagraph');
const changeTextBtn = document.getElementById('changeTextBtn');
const addListItemBtn = document.getElementById('addListItemBtn');
const removeElementBtn = document.getElementById('removeElementBtn');
const reasonsList = document.getElementById('reasonsList');
const yearSpan = document.getElementById('year');

// Set current year in footer
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Messages for the paragraph
const messages = [
  "MAHAL KO AKING BAYAN 143.",
  "MASAYA AKO SA BUHAY KO BILANG PILIPINO.",
  
];

// Reasons to add to the list
const reasons = [
  'MABUBUTI KAMING TAO',
  'TIRADA BADI',
  'WALA LAGEH',
  'GEGE',
  'PADAYON'
];

// Change text on button click
changeTextBtn.addEventListener('click', () => {
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  textParagraph.textContent = randomMsg;
  textParagraph.style.transition = 'opacity 0.2s ease';
  textParagraph.style.opacity = 0.7;
  setTimeout(() => {
    textParagraph.style.opacity = 1;
  }, 100);
});

// Add a new reason
addListItemBtn.addEventListener('click', () => {
  const newLi = document.createElement('li');
  const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
  newLi.textContent = randomReason;
  reasonsList.appendChild(newLi);
});

// Remove last reason
removeElementBtn.addEventListener('click', () => {
  const items = reasonsList.children;
  if (items.length > 0) {
    const lastItem = items[items.length - 1];
    lastItem.style.opacity = '0';
    lastItem.style.transform = 'translateX(30px)';
    setTimeout(() => {
      reasonsList.removeChild(lastItem);
    }, 300);
  } else {
    textParagraph.textContent = "LESGGOO PINAS KAI SOTTO AKING IDOL";
    textParagraph.style.color = '#ff3e6c';
  }
});