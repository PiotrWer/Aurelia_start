document.addEventListener('DOMContentLoaded', () => {
    const characterListScreen = document.getElementById('character-list-screen');
    const characterSheetScreen = document.getElementById('character-sheet-screen');
    const diceRollerScreen = document.getElementById('dice-roller-screen');
    const createCharacterScreen = document.getElementById('create-character-screen');

    const characterListContainer = document.querySelector('.character-list');
    const backButton = characterSheetScreen.querySelector('.fa-arrow-left').parentElement;
    const fab = document.querySelector('#character-list-screen .fab');
    const createCharacterForm = document.getElementById('create-character-form');
    const closeCreateCharacterScreenButton = createCharacterScreen.querySelector('.fa-times').parentElement;

    let characters = [
        {
            id: 1,
            name: 'Gideon Brightwood',
            class: 'Paladyn',
            level: 8,
            system: 'Dungeons & Dragons 5e',
            avatar: 'https://i.imgur.com/8p3hFfD.png',
            attributes: {
                food: '42/42',
                endurance: 16,
                psyche: 15
            },
            skills: [
                { name: 'Cichy chód', tags: ['Społeczne'] },
                { name: 'Atak z zaskoczenia', tags: ['Walka'] },
                { name: 'Kula ognia', tags: ['Walka', 'Magia'] }
            ]
        }
    ];

    function renderCharacterList() {
        characterListContainer.innerHTML = '';
        characters.forEach(char => {
            const charItem = document.createElement('li');
            charItem.className = 'character-item';
            charItem.dataset.id = char.id;
            charItem.innerHTML = `
                <img src="${char.avatar}" alt="${char.name}">
                <div class="character-info">
                    <h2>${char.name}</h2>
                    <p>${char.class}, Poziom ${char.level}</p>
                    <p>${char.system}</p>
                </div>
                <i class="fas fa-chevron-right"></i>
            `;
            characterListContainer.appendChild(charItem);
        });
    }

    function renderCharacterSheet(character) {
        characterSheetScreen.dataset.characterId = character.id;
        const sheet = characterSheetScreen;
        sheet.querySelector('h1').textContent = character.name;
        sheet.querySelector('.character-header img').src = character.avatar;
        sheet.querySelector('.character-header h2').textContent = character.name;
        sheet.querySelector('.character-header p').textContent = `${character.class}, Level ${character.level}`;

        sheet.querySelector('.attribute:nth-child(1) .attribute-value').textContent = character.attributes.food;
        sheet.querySelector('.attribute:nth-child(2) .attribute-value').textContent = character.attributes.endurance;
        sheet.querySelector('.attribute:nth-child(3) .attribute-value').textContent = character.attributes.psyche;

        const skillsList = sheet.querySelector('.skills-list');
        skillsList.innerHTML = '';
        character.skills.forEach(skill => {
            const skillItem = document.createElement('li');
            skillItem.className = 'skill-item';
            skillItem.innerHTML = `
                <h3>${skill.name}</h3>
                <div class="skill-tags">
                    ${skill.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="icon-button"><i class="fas fa-ellipsis-v"></i></button>
            `;
            skillsList.appendChild(skillItem);
        });
    }

    function showScreen(screen) {
        characterListScreen.style.display = 'none';
        characterSheetScreen.style.display = 'none';
        diceRollerScreen.style.display = 'none';
        createCharacterScreen.style.display = 'none';
        screen.style.display = 'block';
    }

    characterListContainer.addEventListener('click', (event) => {
        const charItem = event.target.closest('.character-item');
        if (charItem) {
            const charId = parseInt(charItem.dataset.id);
            const character = characters.find(c => c.id === charId);
            renderCharacterSheet(character);
            showScreen(characterSheetScreen);
        }
    });

    backButton.addEventListener('click', () => showScreen(characterListScreen));

    fab.addEventListener('click', () => {
        createCharacterForm.reset();
        createCharacterForm.dataset.mode = 'create';
        createCharacterScreen.querySelector('h1').textContent = 'Stwórz nową postać';
        showScreen(createCharacterScreen);
    });

    closeCreateCharacterScreenButton.addEventListener('click', () => {
        showScreen(characterListScreen);
    });

    createCharacterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(createCharacterForm);
        const mode = createCharacterForm.dataset.mode;

        if (mode === 'edit') {
            const charId = parseInt(createCharacterForm.dataset.characterId);
            const character = characters.find(c => c.id === charId);
            character.name = formData.get('name');
            character.class = formData.get('class');
            character.level = parseInt(formData.get('level'));
            character.system = formData.get('system');
            character.avatar = formData.get('avatar');
            renderCharacterSheet(character);
            showScreen(characterSheetScreen);
        } else {
            const newCharacter = {
                id: characters.length > 0 ? Math.max(...characters.map(c => c.id)) + 1 : 1,
                name: formData.get('name'),
                class: formData.get('class'),
                level: parseInt(formData.get('level')),
                system: formData.get('system'),
                avatar: formData.get('avatar') || 'https://i.imgur.com/placeholder.png',
                attributes: {
                    food: '10/10',
                    endurance: 10,
                    psyche: 10
                },
                skills: []
            };
            characters.push(newCharacter);
            renderCharacterList();
            showScreen(characterListScreen);
        }
    });

    const deleteCharacterButton = document.querySelector('.fab-delete');
    deleteCharacterButton.addEventListener('click', () => {
        const charId = parseInt(characterSheetScreen.dataset.characterId);
        characters = characters.filter(c => c.id !== charId);
        renderCharacterList();
        showScreen(characterListScreen);
    });

    const editCharacterButton = document.querySelector('.fab-edit');
    editCharacterButton.addEventListener('click', () => {
        const charId = parseInt(characterSheetScreen.dataset.characterId);
        const character = characters.find(c => c.id === charId);

        createCharacterForm.dataset.mode = 'edit';
        createCharacterForm.dataset.characterId = charId;
        createCharacterScreen.querySelector('h1').textContent = 'Edytuj postać';

        createCharacterForm.querySelector('#name').value = character.name;
        createCharacterForm.querySelector('#class').value = character.class;
        createCharacterForm.querySelector('#level').value = character.level;
        createCharacterForm.querySelector('#system').value = character.system;
        createCharacterForm.querySelector('#avatar').value = character.avatar;

        showScreen(createCharacterScreen);
    });

    const tagButtons = document.querySelectorAll('.tags .tag');
    tagButtons.forEach(button => {
        button.addEventListener('click', () => {
            tagButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const tag = button.textContent;
            const skillsList = characterSheetScreen.querySelector('.skills-list');
            const allSkills = skillsList.querySelectorAll('.skill-item');

            allSkills.forEach(skill => {
                if (tag === 'Wszystkie') {
                    skill.style.display = 'flex';
                } else {
                    const skillTags = Array.from(skill.querySelectorAll('.skill-tags .tag')).map(t => t.textContent);
                    if (skillTags.includes(tag)) {
                        skill.style.display = 'flex';
                    } else {
                        skill.style.display = 'none';
                    }
                }
            });
        });
    });

    const diceTypes = {
        'Biegłości': { sides: 12, faces: ['s', 's', 'ss', 'ss', 'a', 'sa', 'sa', 'sa', 'aa', 'aa', 't', ''] },
        'Zdolności': { sides: 8, faces: ['s', 's', 'ss', 'a', 'a', 'sa', 'aa', ''] },
        'Udogodnienia': { sides: 6, faces: ['s', 'a', 'sa', 'aa', '', ''] },
        'Wyzwania': { sides: 12, faces: ['f', 'f', 'ff', 'ff', 'h', 'fh', 'fh', 'fh', 'hh', 'hh', 'd', ''] },
        'Trudności': { sides: 8, faces: ['f', 'f', 'ff', 'h', 'h', 'fh', 'hh', ''] },
        'Komplikacji': { sides: 6, faces: ['f', 'h', 'fh', 'hh', '', ''] }
    };

    const symbolMap = {
        s: 'Sukces',
        a: 'Korzyść',
        t: 'Tryumf',
        f: 'Porażka',
        h: 'Zagrożenie',
        d: 'Katastrofa'
    };

    const diceSelectionContainer = document.querySelector('.dice-selection');
    const dicePoolContainer = document.querySelector('.dice-pool');
    const rollButton = document.querySelector('.roll-button');
    const diceResultContainer = document.querySelector('.dice-result');
    let dicePool = [];

    for (const type in diceTypes) {
        const die = document.createElement('button');
        die.className = 'dice-button';
        die.textContent = type;
        die.addEventListener('click', () => addDieToPool(type));
        diceSelectionContainer.appendChild(die);
    }

    function addDieToPool(type) {
        dicePool.push(type);
        renderDicePool();
    }

    function renderDicePool() {
        dicePoolContainer.innerHTML = '';
        dicePool.forEach((type, index) => {
            const die = document.createElement('button');
            die.className = 'dice-button';
            die.textContent = type;
            die.addEventListener('click', () => removeDieFromPool(index));
            dicePoolContainer.appendChild(die);
        });
    }

    function removeDieFromPool(index) {
        dicePool.splice(index, 1);
        renderDicePool();
    }

    rollButton.addEventListener('click', () => {
        let results = { s: 0, a: 0, t: 0, f: 0, h: 0, d: 0 };
        diceResultContainer.innerHTML = '<h3>Wyniki Rzutu:</h3>';

        dicePool.forEach(type => {
            const die = diceTypes[type];
            const result = die.faces[Math.floor(Math.random() * die.sides)];
            for (const char of result) {
                results[char]++;
            }
        });

        let success = results.s + results.t;
        let failure = results.f + results.d;
        let advantage = results.a;
        let threat = results.h;

        if (success > failure) {
            results.s = success - failure;
            results.f = 0;
        } else {
            results.f = failure - success;
            results.s = 0;
        }

        if (advantage > threat) {
            results.a = advantage - threat;
            results.h = 0;
        } else {
            results.h = threat - advantage;
            results.a = 0;
        }

        let finalResultHtml = '<h3>Ostateczny Wynik:</h3>';
        for (const symbol in results) {
            if (results[symbol] > 0) {
                finalResultHtml += `<div>${symbolMap[symbol]}: ${results[symbol]}</div>`;
            }
        }
        diceResultContainer.innerHTML += finalResultHtml;
    });

    const diceRollerButton = document.querySelector('.fab-dice');
    const closeDiceRollerButton = diceRollerScreen.querySelector('.fa-times').parentElement;

    diceRollerButton.addEventListener('click', () => {
        showScreen(diceRollerScreen);
    });

    closeDiceRollerButton.addEventListener('click', () => {
        showScreen(characterSheetScreen);
    });

    renderCharacterList();
    showScreen(characterListScreen);
});
