// ===== Задание 4: Объект Math — внешний скрипт =====
// Пользовательская функция с return. Обработка исключений через alert().

// Главная вычислительная функция: y = (3 - x) / (x^2 + 3x + 4)
function calcY(x) {
    var denominator = Math.pow(x, 2) + 3 * x + 4;

    // Обработка деления на ноль
    if (denominator === 0) {
        throw new Error("Деление на ноль: знаменатель равен 0 при x = " + x);
    }

    var y = (3 - x) / denominator;
    return y;
}

// Функция, вызываемая по кнопке: читает x, считает y, ловит ошибки
function run() {
    var raw = document.getElementById("xval").value;

    try {
        // Проверка, что введено число
        if (raw === "" || isNaN(raw)) {
            throw new Error("Введите корректное число в поле x.");
        }

        var x = parseFloat(raw);
        var y = calcY(x);

        // Результат в тег <h1>
        document.getElementById("res").innerHTML =
            "y(" + x + ") = " + (Math.round(y * 1000) / 1000);
    } catch (e) {
        // Обработка исключений через alert()
        alert("Ошибка: " + e.message);
        document.getElementById("res").innerHTML = "—";
    }
}
