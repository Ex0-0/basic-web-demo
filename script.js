// Получаем элементы DOM
const colorButton = document.getElementById('colorButton');
const counterElement = document.getElementById('counter');
const textInput = document.getElementById('textInput');
const addButton = document.getElementById('addButton');
const clearButton = document.getElementById('clearButton');
const itemList = document.getElementById('itemList');
const itemCountElement = document.getElementById('itemCount');
const body = document.body;

let clickCount = 0;
let items = 2; // Начинаем с 2, так как есть 2 элемента по умолчанию

// БОЛЬШОЙ массив цветов для фона - 50+ цветов!
const colors = [
    // Яркие цвета
    '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2', '#EF476F', '#073B4C',
    '#7209B7', '#3A86FF', '#FB5607', '#8338EC', '#FF006E', '#FFBE0B', '#3A86FF',
    
    // Пастельные тона
    '#FFAFCC', '#CDB4DB', '#A2D2FF', '#BDE0FE', '#FFC8DD', '#FFE5EC', '#D8E2DC',
    '#FFE5D9', '#FFCAD4', '#F4ACB7', '#9D8189', '#FEC89A', '#FFD7BA', '#ECE4DB',
    
    // Природные цвета
    '#606C38', '#283618', '#FEFAE0', '#DDA15E', '#BC6C25', '#2A9D8F', '#264653',
    '#E9C46A', '#F4A261', '#E76F51', '#588157', '#3A5A40', '#DAD7CD', '#A3B18A',
    
    // Градиентные цвета
    'linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)',
    'linear-gradient(135deg, #A1C4FD 0%, #C2E9FB 100%)',
    'linear-gradient(135deg, #FFECD2 0%, #FCB69F 100%)',
    'linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)',
    'linear-gradient(135deg, #D4FC79 0%, #96E6A1 100%)',
    
    // Неоновые цвета
    '#00FF9D', '#FF00FF', '#00FFFF', '#FFFF00', '#FF00AA', '#AA00FF',
    '#39FF14', '#FF3131', '#00F5FF', '#FF5F1F', '#CCFF00', '#FF10F0',
    
    // Теплые цвета
    '#FF5400', '#FF6D00', '#FF8500', '#FF9100', '#FF9E00', '#FFB700',
    '#FFD000', '#FFEA00', '#FFF700', '#FF9505', '#FF7B00', '#FF5E00',
    
    // Холодные цвета
    '#006466', '#065A60', '#0B525B', '#144552', '#1B3A4B', '#212F45',
    '#272640', '#312244', '#3E1F47', '#4D194D', '#5A189A', '#7209B7',
    
    // Металлические оттенки
    '#C0C0C0', '#D3D3D3', '#A9A9A9', '#808080', '#696969', '#778899',
    '#708090', '#B9D9EB', '#8DB6CD', '#7EC8E3', '#5D8AA8', '#4A646C',
    
    // Сезонные цвета
    '#FFADAD', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#9BF6FF', '#A0C4FF',
    '#BDB2FF', '#FFC6FF', '#FFFFFC', '#FFE5D4', '#FFCAD4', '#F4ACB7'
];


// Функция для обновления счетчика элементов
function updateItemCount() {
    itemCountElement.textContent = items;
}

// Обработчик клика для изменения цвета фона
colorButton.addEventListener('click', function() {
    clickCount++;
    counterElement.textContent = clickCount;
    
    // Меняем цвет фона
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    body.style.backgroundColor = randomColor;
    
    // Анимация кнопки
    colorButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        colorButton.style.transform = 'scale(1)';
    }, 150);
    
    // Добавляем класс для анимации счетчика
    counterElement.classList.add('pulse');
    setTimeout(() => {
        counterElement.classList.remove('pulse');
    }, 300);
});

// Функция для добавления элемента в список
function addListItem(text) {
    if (!text.trim()) return false;
    
    // Создаем новый элемент списка
    const newItem = document.createElement('li');
    
    // Создаем текст элемента
    const textSpan = document.createElement('span');
    textSpan.textContent = text;
    
    // Создаем кнопку удаления
    const deleteSpan = document.createElement('span');
    deleteSpan.className = 'delete-item';
    deleteSpan.innerHTML = '<i class="fas fa-times"></i>';
    
    // Добавляем обработчик удаления
    deleteSpan.addEventListener('click', function() {
        newItem.style.transform = 'translateX(100%)';
        newItem.style.opacity = '0';
        setTimeout(() => {
            itemList.removeChild(newItem);
            items--;
            updateItemCount();
        }, 300);
    });
    
    // Собираем элемент
    newItem.appendChild(textSpan);
    newItem.appendChild(deleteSpan);
    
    // Добавляем анимацию
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(-20px)';
    
    // Добавляем в список
    itemList.appendChild(newItem);
    
    // Анимация появления
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 10);
    
    items++;
    updateItemCount();
    return true;
}

// Обработчик добавления элемента в список
addButton.addEventListener('click', function() {
    const text = textInput.value;
    if (addListItem(text)) {
        textInput.value = '';
        textInput.focus();
    } else {
        alert('Пожалуйста, введите текст!');
    }
});

// Обработчик очистки списка
clearButton.addEventListener('click', function() {
    if (itemList.children.length > 0) {
        if (confirm('Вы уверены, что хотите очистить весь список?')) {
            // Анимация удаления всех элементов
            const items = Array.from(itemList.children);
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = 'translateX(100%)';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        if (item.parentNode) {
                            itemList.removeChild(item);
                        }
                    }, 300);
                }, index * 100);
            });
            
            // Сброс счетчика
            setTimeout(() => {
                items = 0;
                updateItemCount();
            }, items.length * 100 + 300);
        }
    }
});

// Добавляем возможность добавления по Enter
textInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addButton.click();
    }
});

// Добавляем обработчики удаления для существующих элементов
document.querySelectorAll('.delete-item').forEach(deleteBtn => {
    deleteBtn.addEventListener('click', function() {
        const listItem = this.parentNode;
        listItem.style.transform = 'translateX(100%)';
        listItem.style.opacity = '0';
        setTimeout(() => {
            itemList.removeChild(listItem);
            items--;
            updateItemCount();
        }, 300);
    });
});

// Добавляем стиль для анимации пульсации
const style = document.createElement('style');
style.textContent = `
    .pulse {
        animation: pulse 0.3s ease-in-out;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Инициализация
updateItemCount();