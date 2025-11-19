const cards = document.querySelectorAll('.plate');

// Скрываем все карточки
cards.forEach(function (card) {
    card.classList.add('none');
});

let currentIndex = 0; // Для перемещения по карточкам
let currentCard = 0; // Для прогресс бара

// Скрыть кнопку "Назад" на первой карточке
cards[0].querySelector('[data-nav="prev"]').remove();

// Показать первую карточку
cards[currentIndex].classList.remove('none');
cards[currentIndex].classList.add('visible');

// Запускаем прогресс бар (0%)
updateProgressBar ();

window.addEventListener('click', function (event) {

    // Движение вперёд
    if (event.target.closest('[data-nav="next"]')) {

        const result = checkOnAnswer(cards[currentIndex]);
        const answersWrapper = cards[currentIndex].querySelector('[data-answers]');
        
        if (result) {
            // Прогресс бар
            updateProgressBar ('next');

            // Перемещение
            setTimeout(function () {

                // Скрываем текущую карточку с анимацией
                cards[currentIndex].classList.remove('visible');
        
                setTimeout(function () {
                    // Скрываем текущую полностью
                    cards[currentIndex].classList.add('none');

                    // Показываем следующую, готовим к анимации

                    // У следующей карточки индекс на один больше
                    currentIndex = currentIndex + 1;

                    // Показываем следущую карточку
                    cards[currentIndex].classList.remove('none');

                    setTimeout(function () {
                        // Отображаем следующую с анимацией
                        cards[currentIndex].classList.add('visible');
                    }, 100);
                }, 500);
                // Убираем рамку, если вариант выбран
                answersWrapper.classList.remove('required');
            }, 500);
        } else {
            console.error('Enter answer!!!');
            
            // Добавляем рамку, если вариант не выбран
            answersWrapper.classList.add('required');
        }
    };

    // Движение назад
    if (event.target.closest('[data-nav="prev"]')) {
        
        // Прогресс бар
        updateProgressBar ('prev');

        setTimeout(function () {
            // Перемещение между карточками
            if (currentIndex === 0) {
                return;
            }
    
            // Скрываем текущую карточку
            cards[currentIndex].classList.remove('visible');

            setTimeout(function () {
                cards[currentIndex].classList.add('none');

                // Определяем предыдущую карточку и готовим её к анимации
                currentIndex = currentIndex - 1;

                // Показываем предыдущую карточку
                cards[currentIndex].classList.remove('none');

                setTimeout(function () {
                    // Отображаем предыдущую карточку с анимацией
                    cards[currentIndex].classList.add('visible');
                }, 100);
            }, 500);
        }, 500);
    }
});

function checkOnAnswer (card) {

    console.log(card);

    // Проверка на радиокнопки
    const radioBtns = card.querySelectorAll('input[type="radio"]');

    if (radioBtns.length > 0) {
        for (let radio of radioBtns) {
            if (radio.checked === true) {
                return true;
            }
        }
    }

    // Проверка на чекбоксы
    const checkBoxes = card.querySelectorAll('input[type="checkbox"]');

    if (checkBoxes.length > 0) {
        for (let checkBox of checkBoxes) {
            if (checkBox.checked === true) {
                return true;
            }
        }
    }
};

function updateProgressBar (direction = 'start') {

    if (direction === 'next') {
        currentCard = currentCard + 1;
    } else if (direction === 'prev') {
        currentCard = currentCard - 1;
    }

    const progressValue = document.querySelectorAll('.progress__label strong');
    console.log(progressValue);

    const progressLineBar = document.querySelectorAll('.progress__line-bar');
    console.log(progressLineBar);

    const countableCards = document.querySelectorAll('[data-progress]').length
    console.log(countableCards);

    const progress = Math.round((currentCard * 100) / countableCards);
    console.log(progress);

    progressValue.forEach(function (item) {
        item.innerText = progress + '%';
    })

    progressLineBar.forEach(function (item) {
        item.style.width = progress + '%';
    })
};

// Добавляем маску для номера телефона
mask('#tel');

// Проверка на заполненность, если только + или меньше 6 символов (пробелы учитываются)
// тогда очищаем поле ввода и оно не проходит как пустое
const submitForm = document.querySelector('#submitForm');
const telInput = document.querySelector('#tel');

submitForm.onclick = function () {
    if (telInput.value === '+' || telInput.value.length < 6) {
        telInput.value = '';
    }
};

// Работаем с фокусом по чекбоксу и стилизуем рамку вокруг него
const checkBoxPolicy = document.querySelector('#policy');

checkBoxPolicy.addEventListener('focus', function () {
    this.closest('label').classList.add('hovered');
});

checkBoxPolicy.addEventListener('blur', function () {
    this.closest('label').classList.remove('hovered');
});