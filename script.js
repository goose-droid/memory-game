const GameField = document.getElementById("game-field");

const Images = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

let cardPool = [];
let cards = [];
let total = 20;
let card1 = true;
let card1id;
let card2id;
let cardDivs;
let unlocked = true;
let cardLocks = [];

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
            let randNo = getRandomNumber(Images.length);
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
        if (card.style.backgroundColor === "green") {
            foundCards++;
        }
    })
    if (foundCards === total) {
        alert("win!");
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
                e.target.style.backgroundColor = "yellow";
                endFlip();
            } else {
                card1 = true;
                card2id = thisid;
                if (cards[card1id] === cards[card2id]) {
                    e.target.style.backgroundColor = "green";
                    document.getElementById(card1id).style.backgroundColor = "green";
                    endFlip();
                } else {
                    e.target.style.backgroundColor = "red";
                    document.getElementById(card1id).style.backgroundColor = "red";
                    setTimeout(() => {
                        e.target.style.backgroundColor = "aqua";
                        document.getElementById(card1id).style.backgroundColor = "aqua";
                        cardLocks[e.target.id] = false;
                        cardLocks[card1id] = false;
                        endFlip();
                    }, 1500);
                    
                }
            }
        }
    }
    
}

window.onload = (event) => {
    chooseCardPool();
    chooseCardOrder();
    setCardLocks();
    for (let i = 0; i < total; i++) {
        GameField.innerHTML += `<div class='card' id='${i}'>${cards[i]}</div>` ;
    }

    cardDivs = document.querySelectorAll(".card");

    cardDivs.forEach((card) => {
        
        card.addEventListener("click", flipCard);
    })
}


