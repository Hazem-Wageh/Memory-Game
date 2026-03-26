let controlButtons = document.querySelector(".control-buttons");
let startGame = document.querySelector(".control-buttons span");
let yourName = document.querySelector(".info-container .name span");
let WrongTries = document.querySelector(".info-container .tries span");
let blocksContainer = document.querySelector(".memory-game-blocks");


let duration = 1000;


startGame.onclick = function (){
    let messg = prompt("What's Your Name");
    if(messg == null || messg == ""){
        
        yourName.innerHTML = "UNknown";
    }else{
        yourName.innerHTML = messg;
    };
    controlButtons.remove();
};

let blocks = Array.from(blocksContainer.children);



let orderRange = Array.from(Array(blocks.length).keys());
shuffle(orderRange);




blocks.forEach((block , index) =>{
    block.style.order = orderRange[index];

    block.addEventListener("click", function(){
        flipblock(block)
    })
});

function flipblock(selecedblock) {
    selecedblock.classList.add("is-flipped");
    let allFilppedBlocks = blocks.filter((el)=> el.classList.contains("is-flipped"));
    if (allFilppedBlocks.length === 2) {
        stopClicking();
        checkMatchedBlock(allFilppedBlocks[0], allFilppedBlocks[1]);
    }
}

function shuffle(array) {
    let current = array.length,
        temp,
        random;
    while (current > 0) {
        random = Math.floor(Math.random() * current);
        current--;
        temp = array[random];
        array[random] = array[current];
        array[current] = temp;
    };
    return array;
}

function stopClicking(){
    blocksContainer.classList.add("no-clicking");
    setTimeout(() => {
        blocksContainer.classList.remove("no-clicking");

    },duration)
};

function checkMatchedBlock(fristBlock, secondBlock) {
    if(fristBlock.dataset.technology === secondBlock.dataset.technology){
        fristBlock.classList.remove("is-flipped");
        secondBlock.classList.remove("is-flipped");
        fristBlock.classList.add("has-match");
        secondBlock.classList.add("has-match");
    }else{
        WrongTries.innerHTML = parseInt(WrongTries.innerHTML) + 1;
        setTimeout(() => {

            fristBlock.classList.remove("is-flipped");
            secondBlock.classList.remove("is-flipped");
        }, duration)
    };
}