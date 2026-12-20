const GameField = document.getElementById("game-field");

const Images = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

let cardPool = [];
let cards = [];
let total = 20;
let card1 = true;
let card1id;
let card2id;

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

function flipCard(e) {
    //console.log("clicked");
    let thisid = e.target.id;
    //console.log(thisid);
    e.target.style.backgroundColor = "yellow";
    if (card1) {
        card1 = false;
        card1id = thisid;
    } else {
        card1 = true;
        card2id = thisid;
        if (card1id === card2id) {
            e.target.style.backgroundColor = "green";
            document.getElementById(`${card1id}`);
            //i just realized none of this will work
            //because IDs have to be unique. 
        }
    }

}

window.onload = (event) => {
    chooseCardPool();
    chooseCardOrder();
    for (let i = 0; i < total; i++) {
        GameField.innerHTML += `<div class='card' id='${cards[i]}'>${cards[i]}</div>` ;
    }

    const cardDivs = document.querySelectorAll(".card");

    cardDivs.forEach((card) => {
        
        card.addEventListener("click", flipCard);
    })
}


