const boxes = document.querySelectorAll('.box');
const totalElement = document.querySelector('.total span:last-child');

function updateTotal() {
    const activeBox = document.querySelector('.box.active .price');
    if (activeBox) {
        const priceText = activeBox.textContent.trim().split(' ')[0];
        totalElement.textContent = `Total : ${priceText} USD`;
    }
}

boxes.forEach(box => {
    box.addEventListener('click', () => {
        boxes.forEach(b => b.classList.remove('active'));
        box.classList.add('active');
        const radio = box.querySelector('input[type="radio"]');
        radio.checked = true;
        updateTotal();
    });
});

updateTotal();
