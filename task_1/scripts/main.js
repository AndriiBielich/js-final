const LIST_NAME_LS = 'pairs';
const SEPARATOR = '=';

let pairs = JSON.parse(localStorage.getItem(LIST_NAME_LS)) || [];

const getElement = (selector) => {
    const el = document.querySelector(selector);
    if (!el) {
        throw new Error('No element found with selector "' + selector + '"');
    }

    return el;
}

const renderList = (target, list) => {
    target.innerHTML = '';

    for (const item of list) {
        const li = document.createElement('li');
        li.innerText = `${item.name}${SEPARATOR}${item.value}`;
        target.appendChild(li);
    }

    updateDeleteButtonState();
}

const pairForm = getElement('#pairForm');
const inputPair = getElement('#pair');
const errorMessage = getElement('.error-message');
const pairList = getElement('#pairList');
const sortByNameBtn = getElement('#sortByNameBtn');
const sortByValueBtn = getElement('#sortByValueBtn');
const deleteBtn = getElement('#deleteBtn');
const confirmWindow = getElement('#confirmWindow');
const confirmBtn = getElement('#confirmBtn');
const cancelBtn = getElement('#cancelBtn');

const updateDeleteButtonState = () => {
    const items = pairList.querySelectorAll('li.selected');
    deleteBtn.disabled = !items.length;
}

const sortPairs = (fieldName) => {
    pairs.sort((a, b) => a[fieldName].localeCompare(b[fieldName]));
    renderList(pairList, pairs);
}

window.addEventListener('DOMContentLoaded', () => {
    renderList(pairList, pairs);
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem(LIST_NAME_LS, JSON.stringify(pairs));
});

pairForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputValue = inputPair?.value;
    const regex = /^[A-Za-z0-9]+\s*=\s*[A-Za-z0-9]+$/;

    if (!regex.test(inputValue)) {
        errorMessage.classList.add('show');
        return;
    }

    errorMessage.classList.remove('show');
    const pair = inputValue
        .split(SEPARATOR)
        .map((item) => item.trim());

    if (pairs.some((item) => item.name === pair[0])) {
        confirmWindow.classList.add('show-modal-window');
    } else {
        pairs.push({
            name: pair[0],
            value: pair[1]
        });
        renderList(pairList, pairs);
        inputPair.value = '';
    }
});

confirmBtn.addEventListener('click', () => {
    const inputValue = inputPair?.value;
    const pair = inputValue
        .split(SEPARATOR)
        .map((item) => item.trim());

    const index = pairs.findIndex((p) => p.name === pair[0]);
    pairs[index].value = pair[1];

    renderList(pairList, pairs);
    inputPair.value = '';
    confirmWindow.classList.remove('show-modal-window');
});

cancelBtn.addEventListener('click', () => {
    confirmWindow.classList.remove('show-modal-window');
});

sortByNameBtn.addEventListener('click', () => sortPairs('name'));

sortByValueBtn.addEventListener('click', () => sortPairs('value'));

let isSelected = false;
let isDragging = false;

pairList.addEventListener('mousedown', (e) => {
    const li = e.target.closest('li');
    isSelected = true;
    isDragging = true;
    if (!li) {
        return;
    }

    li.classList.add('selected');
});

pairList.addEventListener('mousemove', (e) => {
    if (!isSelected) {
        return;
    }

    const li = e.target.closest('li');

    if (!li) {
        return;
    }

    li.classList.add('selected');
})

document.addEventListener('mouseup', () => {
    if (isSelected) {
        isSelected = false;
        setTimeout(() => { isDragging = false }, 10);
    }

    updateDeleteButtonState();
});

document.addEventListener('click', (e) => {
    if (isDragging) {
        return;
    }

    if (!e.target.closest('li') && !e.target.closest('#deleteBtn')) {
        pairList.querySelectorAll('li.selected').forEach(li => li.classList.remove('selected'));
    }

    updateDeleteButtonState();
});

deleteBtn.addEventListener('click', () => {
    const selectedItems = pairList.querySelectorAll('li.selected');
    const arr = Array.from(selectedItems)
                                .map((item) => {
                                    const pair = item.innerText.split(SEPARATOR);
                                    return pair[0];
                                });
    pairs = pairs.filter((p) => !arr.includes(p.name));
    renderList(pairList, pairs);
});
