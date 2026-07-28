/*-------------------------------- Constants --------------------------------*/
let playCount = 0;
let feedCount = 0;
let sleepCount = 0;

/*---------------------------- Variables (state) ----------------------------*/
const playBtnEl = document.querySelector('#play');
const feedBtnEl = document.querySelector('#feed');
const sleepBtnEl = document.querySelector('#sleep');
const playComment = document.querySelector('#boredom-stat');
const feedComment = document.querySelector('#hunger-stat');
const sleepComment = document.querySelector('#sleepiness-stat');

/*------------------------ Cached Element References ------------------------*/


/*-------------------------------- Functions --------------------------------*/

function handlePlay() {
    playCount += 1;
    playBtnEl.textContent = `${playCount} play(s). Play Times`;
}
playBtnEl.addEventListener('click', handlePlay);

function handleFeed() {
    feedCount += 1;
    feedBtnEl.textContent = `${feedCount} feed(s). Feed Times`;
}
feedBtnEl.addEventListener('click', handleFeed);

function handleSleep() {
    sleepCount += 1;
    sleepBtnEl.textContent = `${sleepCount} sleep(s). Sleep Times`;
}
sleepBtnEl.addEventListener('click', handleSleep);


/*----------------------------- Event Listeners -----------------------------*/