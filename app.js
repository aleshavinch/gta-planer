
const quests = [
    { id: 1, name: "Купить продукты", xp: 10 },
    { id: 2, name: "Позвонить другу", xp: 15 },
    { id: 3, name: "Сделать тренировку", xp: 20 }
];

let xp = 0;
let level = 1;

const questList = document.getElementById('quest-list');
const xpDisplay = document.getElementById('xp');
const levelDisplay = document.getElementById('level');

function renderQuests() {
    questList.innerHTML = '';
    quests.forEach(q => {
        const div = document.createElement('div');
        div.classList.add('quest');
        div.innerHTML = `
            <p>${q.name} — <b>${q.xp} XP</b></p>
            <button onclick="completeQuest(${q.id})">Выполнить</button>
        `;
        questList.appendChild(div);
    });
}

function completeQuest(id) {
    const quest = quests.find(q => q.id === id);
    if (!quest) return;
    xp += quest.xp;
    quests.splice(quests.indexOf(quest), 1);

    if (xp >= level * 50) {
        xp = 0;
        level++;
    }
    xpDisplay.textContent = xp;
    levelDisplay.textContent = level;
    renderQuests();
}

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

renderQuests();
