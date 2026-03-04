let compliments = [
    "🌺 Ты самая добрая!",
    "🌷 Ты трудолюбивая!",
    "✨ Ты вдохновляешь!",
    "💝 КАРТЕЛЬ СТРЕЛЯЕТ ПО НОГАМ",
    "💕 ты картель, а я ноги (Соне)"
];

function generate() {
    // Получаем значения из полей
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    
    // Выбираем случайный комплимент
    let randomIndex = Math.floor(Math.random() * compliments.length);
    let randomCompliment = compliments[randomIndex];
    
    // Получаем элемент для вывода
    let output = document.getElementById("output");
    
    // Формируем поздравление
    let greeting = "";
    
    if (name.trim() === "") {
        // Если имя не введено
        greeting = `🌸 С 8 Марта, дорогая ${role}!<br><br>${randomCompliment}`;
    } else {
        // Если имя введено
        greeting = `🌸 С 8 Марта, ${name}!<br><br>Ты замечательная ${role}!<br><br>${randomCompliment}`;
    }
    
    // Добавляем эмодзи в зависимости от роли
    if (role === "мама") {
        greeting = greeting.replace("🌸", "💐👩‍👧");
    } else if (role === "сестра") {
        greeting = greeting.replace("🌸", "💐👯‍♀️");
    }
    
    // Показываем поздравление
    output.innerHTML = greeting;
    
    // Маленькая анимация - мигание фона
    document.body.style.backgroundColor = "#ffe4ec";
    setTimeout(() => {
        document.body.style.backgroundColor = "";
    }, 200);
}

// Добавляем возможность нажать Enter для создания поздравления
document.getElementById("name").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        generate();
    }
});

// Сюрприз: при загрузке страницы показываем случайное поздравление (опционально)
window.addEventListener("load", function() {
    // Можно раскомментировать, если хочешь показывать пример при загрузке
    // setTimeout(() => {
    //     document.getElementById("name").value = "Дорогая";
    //     generate();
    // }, 500);
});
