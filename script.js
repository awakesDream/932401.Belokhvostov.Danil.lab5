document.addEventListener("DOMContentLoaded", function () {

    // Ключи для хранения данных в localStorage
    var themeKey = "theme";
    var skillsKey = "skills";
    var hiddenKey = "hidden";

    // Поиск элементов страницы
    var body = document.body;
    var themeBtn = document.getElementById("theme-toggle");
    var addBtn = document.getElementById("add-skill");
    var clearBtn = document.getElementById("clear-skills");
    var hideBtn = document.getElementById("toggle-skills");
    var list = document.getElementById("skills-list");
    var block = document.getElementById("skills-list-section");

    // Проверка существования списка
    if (!list) {
        console.log("Элемент не найден: #skills-list");
        return;
    }

    // Проверка существования остальных элементов
    var buttons = [
        [themeBtn, "theme-toggle"],
        [addBtn, "add-skill"],
        [clearBtn, "clear-skills"],
        [hideBtn, "toggle-skills"],
        [block, "skills-list-section"]
    ];

    for (var i = 0; i < buttons.length; i++) {
        if (!buttons[i][0]) {
            console.log("Элемент не найден: #" + buttons[i][1]);
            return;
        }
    }

    // Сохранение навыков в localStorage
    function saveSkills() {
        var items = list.querySelectorAll("li");
        var data = [];

        for (var i = 0; i < items.length; i++) {
            var skill = items[i].querySelector("span");

            if (skill) {
                data.push(skill.textContent.trim());
            }
        }

        localStorage.setItem(skillsKey, JSON.stringify(data));
    }

    // Создание нового элемента списка
    function makeItem(text) {
        var li = document.createElement("li");

        var span = document.createElement("span");
        span.textContent = text + " ";
        li.appendChild(span);

        var btn = document.createElement("button");
        btn.className = "remove-skill";
        btn.type = "button";
        btn.textContent = "Удалить";

        li.appendChild(btn);

        return li;
    }

    // Отображение списка навыков
    function showSkills(arr) {
        list.innerHTML = "";

        for (var i = 0; i < arr.length; i++) {
            list.appendChild(makeItem(arr[i]));
        }
    }

    // Загрузка навыков из localStorage
    function loadSkills() {
        var data = localStorage.getItem(skillsKey);

        if (!data) return;

        try {
            var skills = JSON.parse(data);

            if (Array.isArray(skills)) {
                showSkills(skills);
            }
        } catch (error) {
            console.log("Ошибка загрузки навыков:", error);
        }
    }

    // Установка темы страницы
    function setTheme(dark) {
        if (dark) {
            body.classList.add("dark-theme");
            themeBtn.textContent = "Светлая тема";
        } else {
            body.classList.remove("dark-theme");
            themeBtn.textContent = "Тёмная тема";
        }
    }

    // Загрузка сохранённой темы
    function loadTheme() {
        setTheme(localStorage.getItem(themeKey) === "dark");
    }

    // Восстановление скрытого состояния секции
    function loadHidden() {
        if (localStorage.getItem(hiddenKey) === "1") {
            block.classList.add("invisible");
            hideBtn.textContent = "Показать список навыков";
        }
    }

    // Переключение темы
    themeBtn.onclick = function () {
        var dark = body.classList.toggle("dark-theme");

        themeBtn.textContent = dark
            ? "Светлая тема"
            : "Тёмная тема";

        localStorage.setItem(themeKey, dark ? "dark" : "light");
    };

    // Добавление нового навыка
    addBtn.onclick = function () {
        var name = prompt("Введите название навыка:");

        if (!name || name.trim() === "") return;

        list.appendChild(makeItem(name.trim()));

        saveSkills();
    };

    // Очистка всех навыков
    clearBtn.onclick = function () {
        var items = list.querySelectorAll("li");

        if (items.length === 0) {
            alert("Навыки уже удалены");
            return;
        }

        for (var i = 0; i < items.length; i++) {
            items[i].remove();
        }

        saveSkills();
    };

    // Скрытие и показ всей секции навыков
    hideBtn.onclick = function () {
        block.classList.toggle("invisible");

        var hidden = block.classList.contains("invisible");

        hideBtn.textContent = hidden
            ? "Показать список навыков"
            : "Скрыть список навыков";

        localStorage.setItem(hiddenKey, hidden ? "1" : "0");
    };

    // Удаление конкретного навыка
    block.onclick = function (event) {
        if (event.target.className === "remove-skill") {
            var item = event.target.closest("li");

            if (item) {
                item.remove();
                saveSkills();
            }
        }
    };

    // Восстановление сохранённых данных при загрузке
    loadTheme();
    loadSkills();
    loadHidden();

    console.log("Страница загружена");
});
