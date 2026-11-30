const seatButtons = document.querySelectorAll('[data-seat]');
const selectedSeat = document.querySelector('#selected-seat');

seatButtons.forEach((button) => {
  button.addEventListener('click', () => {
    seatButtons.forEach((seat) => {
      seat.classList.remove('selected');
      seat.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('selected');
    button.setAttribute('aria-pressed', 'true');
    selectedSeat.textContent = button.dataset.seat;
  });
});
