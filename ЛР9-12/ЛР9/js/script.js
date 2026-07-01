// Ждем пока загрузится DOM, чтобы элементы гарантированно существовали на странице
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("connection-status").textContent = "Способ №1: Внешний файл script.js успешно подключен и вывел лог в интерфейс!";
});

/**
 * 1. Функция демонстрирует: alert, confirm, prompt, if/else, switch и return
 */
function runDialogsAndConditions() {
    let outputBox = document.getElementById("loop-output");
    outputBox.innerHTML = ""; // Очищаем старые логи
    
    let ageInput = prompt("Введите ваш возраст (число):", "17");
    
    if (ageInput === null) {
        outputBox.innerHTML = "<span style='color: #ff5555;'>Вы отменили ввод возраста!</span>";
        return; 
    }
    
    let age = parseInt(ageInput);
    let resultMessage = "";

    if (isNaN(age)) {
        resultMessage += "Результат проверки возраста: Вы ввели не число!\n";
    } else if (age >= 18) {
        resultMessage += `Результат проверки возраста: Ваш возраст ${age} — совершеннолетний!\n`;
    } else {
        resultMessage += `Результат проверки возраста: Ваш возраст ${age} — вы ещё студент, отлично!\n`;
    }

    let userAgrees = confirm("Хотите выбрать ваш любимый предмет?");
    
    if (userAgrees) {
        let subject = prompt("Введите цифру предмета:\n1 - Веб\n2 - Дизайн\n3 - Программирование");
        
        switch (subject) {
            case "1":
                resultMessage += "Выбранный предмет: Веб-технологии — отличный выбор!";
                break;
            case "2":
                resultMessage += "Выбранный предмет: Дизайн — творческий путь!";
                break;
            case "3":
                resultMessage += "Выбранный предмет: C# и базы данных — мощная база!";
                break;
            default:
                resultMessage += "Выбранный предмет: Такого варианта в switch не предусмотрено.";
                break;
        }
    } else {
        resultMessage += "Вы отказались выбирать любимый предмет.";
    }

    // Выводим весь собранный текст диалогов на экран
    outputBox.textContent = resultMessage;
}

/**
 * 2. Функция демонстрирует: циклы for, while, do...while, а также break и continue
 */
function runLoopsAndControl() {
    let outputBox = document.getElementById("loop-output");
    let logResult = ""; // Сюда будем накапливать строки вместо консоли

    logResult += "--- 1. Цикл FOR с оператором CONTINUE ---\n";
    // Выведем только нечетные числа от 1 до 5
    for (let i = 1; i <= 5; i++) {
        if (i % 2 === 0) {
            continue; // Пропускаем четные числа
        }
        logResult += "Итерация цикла for (нечетное число): " + i + "\n";
    }

    logResult += "\n--- 2. Цикл WHILE с оператором BREAK ---\n";
    let count = 0;
    while (count < 10) {
        if (count === 3) {
            logResult += "Достигли числа 3. Прерываем цикл с помощью BREAK!\n";
            break; // Досрочный выход
        }
        logResult += "Счетчик цикла while: " + count + "\n";
        count++;
    }

    logResult += "\n--- 3. Цикл DO...WHILE ---\n";
    let x = 5;
    do {
        logResult += "Этот код выполнился хотя бы 1 раз, даже если условие ложно. x = " + x + "\n";
        x++;
    } while (x < 5);
    
    // Выводим результаты работы циклов прямо в веб-интерфейс
    outputBox.textContent = logResult;
}