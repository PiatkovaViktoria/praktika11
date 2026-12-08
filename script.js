const get = (id) => document.getElementById(id);
const gallery = get('gallery');
const search = get('search');
const tabs = get('tabs');
const modal = get('modal');
const categories = new Set();
let activeCategory = '';

// Фильтрация карточек
function filterCards()
{
    const value = search.value.trim().toLowerCase();

    for (const card of gallery.querySelectorAll('.card'))
    {
        const category = card.dataset.category;

        card.hidden = !category.includes(value) ||
            (activeCategory !== '' && category !== activeCategory);
    }
}

// Создание вкладки
function createTab(label, key)
{
    const button = document.createElement('button');
    button.textContent = label;
    button.type = 'button';

    button.addEventListener('click', () =>
    {
        activeCategory = key;

        for (const tab of tabs.querySelectorAll('button'))
        {
            tab.classList.toggle('active', tab === button);
        }

        filterCards();
    });

    tabs.append(button);
    return button;
}

createTab('Все', '').classList.add('active');

// Обновление счётчика
function updateCount()
{
    get('count').textContent = gallery.children.length;
}

// Создание карточки
function createCard(title, category, image)
{
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.category = category.toLowerCase();

    const img = document.createElement('img');
    img.src = image;
    img.alt = title;
    img.loading = 'lazy';
    img.width = 500;
    img.height = 300;

    const heading = document.createElement('h2');
    heading.textContent = title;

    const info = document.createElement('p');
    info.textContent = 'Категория: ' + category;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const details = document.createElement('button');
    details.textContent = 'Подробнее';

    const favorite = document.createElement('button');
    favorite.textContent = 'В избранное';

    const remove = document.createElement('button');
    remove.textContent = 'Удалить';

    // Открытие модального окна
    function openModal()
    {
        get('modal-title').textContent = title;
        get('modal-category').textContent = 'Категория: ' + category;
        get('modal-image').src = image;
        get('modal-image').alt = title;
        modal.showModal();
    }

    details.addEventListener('click', openModal);
    img.addEventListener('click', openModal);

    // Добавление в избранное
    favorite.addEventListener('click', () =>
    {
        if (card.classList.toggle('favorite'))
        {
            favorite.textContent = 'Из избранного';
        }
        else
        {
            favorite.textContent = 'В избранное';
        }
    });

    // Удаление карточки
    remove.addEventListener('click', () =>
    {
        card.remove();
        updateCount();
    });

    // Подсветка при наведении
    card.addEventListener('mouseover', () =>
    {
        card.classList.add('highlight');
    });

    card.addEventListener('mouseleave', () =>
    {
        card.classList.remove('highlight');
    });

    actions.append(details, favorite, remove);
    card.append(img, heading, info, actions);
    gallery.append(card);

    const key = card.dataset.category;

    if (!categories.has(key))
    {
        categories.add(key);
        createTab(category, key);
    }

    updateCount();
    filterCards();
}

// Закрытие модального окна
get('close-modal').addEventListener('click', () =>
{
    modal.close();
});

// Добавление артефакта, в том числе через Enter
get('add-form').addEventListener('submit', (event) =>
{
    event.preventDefault();

    const title = get('artifact-title').value.trim();
    const category = get('artifact-category').value.trim();
    const image = get('artifact-image').value.trim();

    if (!title || !category || !image)
    {
        get('banner').hidden = false;
        return;
    }

    get('banner').hidden = true;
    createCard(title, category, image);
    event.currentTarget.reset();
});

search.addEventListener('input', filterCards);

// Переключение темы
get('theme-btn').addEventListener('click', () =>
{
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme'))
    {
        get('theme-btn').textContent = 'Светлая тема';
    }
    else
    {
        get('theme-btn').textContent = 'Тёмная тема';
    }
});

// Тестовые артефакты с оптимизированными изображениями
createCard('Горный пейзаж', 'Природа', './images/mountains.webp');
createCard('Керамическая ваза', 'Искусство', './images/vase.webp');
createCard('Старинные дома', 'Архитектура', './images/houses.webp');