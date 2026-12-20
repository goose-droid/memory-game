const GameField = document.getElementById("game-field");
const DwImages = ["dw-armored-knight.webP", "dw-axe-knight.webP", "dw-blue-dragon.webP", "dw-demon-knight.webP", "dw-drakee.webP", "dw-drakeema.webP", "dw-droll.webP", "dw-drollmagi.webP", "dw-druin.webP", "dw-druinlord.webP", "dw-ghost.webP", "dw-goldman.webP", "dw-golem.webP", "dw-green-dragon.webP", "dw-knight.webP", "dw-magician.webP", "dw-magidrakee.webP", "dw-magiwyvern.webP", "dw-metal-scorpion.webP", "dw-metal-slime.webP", "dw-poltergeist.webP", "dw-red-dragon.webP", "dw-red-slime.webP", "dw-rogue-scorpion.webP", "dw-scorpion.webP", "dw-skeleton.webP", "dw-slime.webP", "dw-specter.webP", "dw-starwyvern.webP", "dw-stoneman.webP", "dw-warlock.webP", "dw-werewolf.webP", "dw-wizard.webP", "dw-wolf.webP", "dw-wolflord.webP", "dw-wraith-knight.webP", "dw-wraith.webP", "dw-wyvern.webP"];
const DwNames = ["Armored Knight", "Axe Knight", "Blue Dragon", "Demon Knight", "Drakee", "Drakeema", "Droll", "Drollmagi", "Druin", "Druinlord", "Ghost", "Goldman", "Golem", "Green Dragon", "Knight", "Magician", "Magidrakee", "Magiwyvern", "Metal Scorpion", "Metal Slime", "Poltergeist", "Red Dragon", "Red Slime", "Rouge Scorpion", "Scorpion", "Skeleton", "Slime", "Specter", "Starwyvern", "Stoneman", "Warlock", "Werewolf", "Wizard", "Wolf", "Wolflord", "Wraith Knight", "Wraith", "Wyvern"];
const themes = ["dw"];
const themeImages = [DwImages];
const themeNames = [DwNames];

let images = [];
let names = [];

let cardPool = [];
let cards = [];
let total = 20;
let card1 = true;
let card1id;
let card2id;
let cardDivs;
let unlocked = true;
let cardLocks = [];
let turns = 0;

function setTheme(theme) {
    let themeIndex = themes.indexOf(theme);
    images = themeImages[themeIndex];
    console.log(images);
    names = themeNames[themeIndex];
    console.log(names);
}

function setCardLocks() {
    for (let i = 0; i < cards.length; i++) {
        cardLocks.push(false);
    }
}

function getRandomNumber(ceiling) {
    return Math.floor(Math.random() * ceiling);
}

function countElemtentsInArray(array, element) {
    let count = 0;
    for (let i = 0; i < array.length; i++) {
        if(array[i] === element) {
            count++
        }
    }
    return count;
}

function chooseCardPool() {
    for (let i = 0; i < (total / 2); i++) {
        let goodNumber = false;
        while (!goodNumber) {
            let randNo = getRandomNumber(images.length);
            if (countElemtentsInArray(cardPool, randNo) < 1) {
                cardPool.push(randNo);
                goodNumber = true;
            }
        }
    }
}

function chooseCardOrder() {
    for (let i = 0; i < total; i++) {
        let goodNumber = false;
        while (!goodNumber) {
            let randNo = getRandomNumber(cardPool.length);
            if (countElemtentsInArray(cards, cardPool[randNo]) < 2) {
                cards.push(cardPool[randNo]);
                goodNumber = true;
            }
        }
    }
}

function endFlip() {
    let foundCards = 0;
    cardDivs.forEach((card) => { 
        if (card.style.borderColor === "green") {
            foundCards++;
        }
    })
    if (foundCards === total) {
        alert(`You won in ${turns} turns!`);
    } else {
        unlocked = true;
    }
}

function flipCard(e) {
    if (unlocked) {
        if (!cardLocks[e.target.id]) {
            unlocked = false;
            cardLocks[e.target.id] = true;
            //console.log("clicked");
            let thisid = e.target.id;
            //console.log(thisid);
            if (card1) {
                card1 = false;
                card1id = thisid;
                e.target.innerHTML = `<img src='img/${images[cards[thisid]]}'><div>${names[cards[thisid]]}</div>`;
                endFlip();
            } else {
                turns++;
                card1 = true;
                card2id = thisid;
                if (cards[card1id] === cards[card2id]) {
                    e.target.style.borderColor = "green";
                    document.getElementById(card1id).style.borderColor = "green";
                    e.target.innerHTML = `<img src='img/${images[cards[thisid]]}'><div>${names[cards[thisid]]}</div>`;
                    endFlip();
                } else {
                    e.target.style.borderColor = "red";
                    document.getElementById(card1id).style.borderColor = "red";
                    e.target.innerHTML = `<img src='img/${images[cards[thisid]]}'><div>${names[cards[thisid]]}</div>`;
                    setTimeout(() => {
                        e.target.style.borderColor = "white";
                        document.getElementById(card1id).style.borderColor = "white";
                        e.target.innerHTML = "";
                        document.getElementById(card1id).innerHTML = "";
                        cardLocks[e.target.id] = false;
                        cardLocks[card1id] = false;
                        endFlip();
                    }, 800);
                    
                }
            }
        }
    }  
}

function startGame(theme) {
    setTheme(theme);
    chooseCardPool();
    chooseCardOrder();
    setCardLocks();
    for (let i = 0; i < total; i++) {
        GameField.innerHTML += `<div class='card' id='${i}'></div>` ;
    }

    cardDivs = document.querySelectorAll(".card");

    cardDivs.forEach((card) => {
        
        card.addEventListener("click", flipCard);
    })
}

window.onload = (event) => {
    startGame("dw");
    
}