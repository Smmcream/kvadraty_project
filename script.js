// Получаем элементы DOM
const square = document.getElementById('square');
const scoreElement = document.getElementById('score');
let clickCount = 0;

// Устанавливаем начальный случайный цвет
setRandomColor();

// Добавляем обработчик клика
square.addEventListener('click', function() {
    // Меняем цвет
    setRandomColor();
    
    // Увеличиваем счетчик и обновляем отображение
    clickCount++;
    scoreElement.textContent = `Кликов: ${clickCount}`;
    
    // Добавляем анимацию нажатия
    square.style.transform = 'scale(0.95)';
    setTimeout(() => {
        square.style.transform = 'scale(1)';
    }, 100);
});

// Функция для установки случайного цвета
function setRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    
    // Автоматически подбираем контрастный цвет текста
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    square.style.color = brightness > 128 ? 'black' : 'white';
}