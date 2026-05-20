'use strict';

// Get elements from HTML
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');

// Open modal (show it)
const openModal = function () {
  modal.classList.remove('hidden'); // show modal
  overlay.classList.remove('hidden'); // show overlay
};

// Close modal (hide it)
const closeModal = function () {
  modal.classList.add('hidden'); // hide modal
  overlay.classList.add('hidden'); // hide overlay
};

// Add click event to all open buttons
for (let i = 0; i < btnsOpenModal.length; i++) {
  btnsOpenModal[i].addEventListener('click', openModal);
}

// Close when clicking X button
btnCloseModal.addEventListener('click', closeModal);

// Close when clicking outside (overlay)
overlay.addEventListener('click', closeModal);

// Close when pressing ESC key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
