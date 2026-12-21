const GameField = document.getElementById("game-field");

const DwImages = ["dw-armored-knight.webP", "dw-axe-knight.webP", "dw-blue-dragon.webP", "dw-demon-knight.webP", "dw-drakee.webP", "dw-drakeema.webP", "dw-droll.webP", "dw-drollmagi.webP", "dw-druin.webP", "dw-druinlord.webP", "dw-ghost.webP", "dw-goldman.webP", "dw-golem.webP", "dw-green-dragon.webP", "dw-knight.webP", "dw-magician.webP", "dw-magidrakee.webP", "dw-magiwyvern.webP", "dw-metal-scorpion.webP", "dw-metal-slime.webP", "dw-poltergeist.webP", "dw-red-dragon.webP", "dw-red-slime.webP", "dw-rogue-scorpion.webP", "dw-scorpion.webP", "dw-skeleton.webP", "dw-slime.webP", "dw-specter.webP", "dw-starwyvern.webP", "dw-stoneman.webP", "dw-warlock.webP", "dw-werewolf.webP", "dw-wizard.webP", "dw-wolf.webP", "dw-wolflord.webP", "dw-wraith-knight.webP", "dw-wraith.webP", "dw-wyvern.webP"];
const DwNames = ["Armored Knight", "Axe Knight", "Blue Dragon", "Demon Knight", "Drakee", "Drakeema", "Droll", "Drollmagi", "Druin", "Druinlord", "Ghost", "Goldman", "Golem", "Green Dragon", "Knight", "Magician", "Magidrakee", "Magiwyvern", "Metal Scorpion", "Metal Slime", "Poltergeist", "Red Dragon", "Red Slime", "Rouge Scorpion", "Scorpion", "Skeleton", "Slime", "Specter", "Starwyvern", "Stoneman", "Warlock", "Werewolf", "Wizard", "Wolf", "Wolflord", "Wraith Knight", "Wraith", "Wyvern"];

const EbbImages = ["ebb-alarm-ghost.webP", "ebb-alligator.webP", "ebb-armor.webP", "ebb-bag-lady.webP", "ebb-barbot.webP", "ebb-b-b-gang.webP", "ebb-bear.webP", "ebb-big-foot.webP", "ebb-big-woodoh.webP", "ebb-bionic-bat.webP", "ebb-bioniccenti.webP", "ebb-BionicScorp.webP", "ebb-bison.webP", "ebb-blue-starman.webP", "ebb-bomber.webP", "ebb-buffalo.webP", "ebb-centipede.webP", "ebb-cerebrum.webP", "ebb-cougar.webP", "ebb-crocodile.webP", "ebb-crow.webP", "ebb-dadseyes.webP", "ebb-dr-distorto.webP", "ebb-dust-ball.webP", "ebb-eagle.webP", "ebb-elephant.webP", "ebb-energy-robot.webP", "ebb-fire-ball.webP", "ebb-fly.webP", "ebb-foureyes.webP", "ebb-fugitive.webP", "ebb-gabilan.webP", "ebb-gang-zombie.webP", "ebb-gargoyle.webP", "ebb-ghost.webP", "ebb-giga-borg.webP", "ebb-gorilla.webP", "ebb-grizzly-bear.webP", "ebb-groucho.webP", "ebb-hippie.webP", "ebb-hyena.webP", "ebb-juana.webP", "ebb-kelly.webP", "ebb-lamp.webP", "ebb-last-starman.webP", "ebb-lil-saucer.webP", "ebb-mad-car.webP", "ebb-mad-truck.webP", "ebb-magic-snail.webP", "ebb-maniac-truck.webP", "ebb-mega-borg.webP", "ebb-momseyes.webP", "ebb-mook.webP", "ebb-mr-bat.webp", "ebb-nancy.webP", "ebb-nasty-zombie.webP", "ebb-oh-mook.webP", "ebb-old-robot.webP", "ebb-omega-borg.webP", "ebb-omega-saucer.webP", "ebb-polar-bear.webP", "ebb-pseudozombi.webP", "ebb-psychocar.webP", "ebb-psycho-truck.webP", "ebb-raeb-yddet.webP", "ebb-rattlesnake.webP", "ebb-rat.webP", "ebb-red-snake.webP", "ebb-rockoyle.webP", "ebb-rope.webP", "ebb-scorpion.webP", "ebb-scrapper.webP", "ebb-seagull.webP", "ebb-shroudley.webP", "ebb-silver-wolf.webP", "ebb-skunk.webP", "ebb-sky-yddet.webP", "ebb-snake.webP", "ebb-spider.webP", "ebb-starman.webP", "ebb-star-miner.webP", "ebb-stray-dog.webP", "ebb-super-energy.webP", "ebb-tarantula.webP", "ebb-tiger.webP", "ebb-titanees.webP", "ebb-titanian.webP", "ebb-ullrich.webP", "ebb-ultra-barbot.webP", "ebb-wally.webP", "ebb-watcher.webP", "ebb-wolf.webP", "ebb-woodoh.webP", "ebb-zombie.webP"];
const EbbNames = ["Alarm Ghost", "Alligator", "Armor", "Bag Lady", "Barbot", "B. B. Gang", "Bear", "Big Foot", "Big Woodoh", "Bionic Bat", "BionicCenti", "BionicScorp", "Bison", "Blue Starman", "Bomber", "Buffalo", "Centipede", "Cerebrum", "Cougar", "Crocodile", "Crow", "Dadseyes", "Dr. Distorto", "Dust Ball", "Eagle", "Elephant", "Energy Robot", "Fire Ball", "Fly", "Foureyes", "Fugitive", "Gabilan", "Gang Zombie", "Gargoyle", "Ghost", "Giga Borg", "Gorilla", "Grizzly Bear", "Groucho", "Hippie", "Hyena", "Juana", "Kelly", "Lamp", "Last Starman", "Lil' Saucer", "Mad Car", "Mad Truck", "Magic Snail", "Maniac Truck", "Mega Borg", "Momseyes", "Mook", "Mr. Bat", "Nancy", "Nasty Zombie", "Oh-Mook", "Old Robot", "Omega Borg", "Omega Saucer", "Polar Bear", "PseudoZombi", "PsychoCar", "Psycho Truck", "Raeb Yddet", "Rattlesnake", "Rat", "Red Snake", "Rockoyle", "Rope", "Scorpion", "Scrapper", "Seagull", "Shroudley", "Silver Wolf", "Skunk", "Sky Yddet", "Snake", "Spider", "Starman", "Star Miner", "Stray Dog", "Super Energy", "Tarantula", "Tiger", "Titanees", "Titanian", "Ullrich", "Ultra Barbot", "Wally", "Watcher", "Wolf",  "Woodoh", "Zombie"];


const themes = ["dw", "ebb"];
const themeImages = [DwImages, EbbImages];
const themeNames = [DwNames, EbbNames];

const ThemeChoice = document.getElementById("theme-choice");
const DwButton = document.getElementById("dw-button");
const EbbButton = document.getElementById("ebb-button");
const EndingText = document.getElementById("ending-message");
const GameInfo = document.getElementById("game-info");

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
        GameInfo.classList.add("hidden");
        EndingText.innerHTML = `You won in ${turns} turns!`;
        EndingText.classList.remove("hidden");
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
                GameInfo.innerHTML = `Turns: ${turns}`;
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
                        e.target.style.borderColor = "#c2cbf5";
                        document.getElementById(card1id).style.borderColor = "#c2cbf5";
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
    ThemeChoice.classList.add("hidden");
    GameInfo.classList.remove("hidden");
    GameInfo.innerHTML = `Turns: ${turns}`;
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
    DwButton.addEventListener("click", () => {
        startGame("dw");
    });
    EbbButton.addEventListener("click", () => {
        startGame("ebb");
    });    
}