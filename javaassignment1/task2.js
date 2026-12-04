let lives = 3;
let level = 1;
let score = 200;
console.log("Starting Score:",score)
score+=100;
console.log("Collects Coins:",score)
score-=30;
console.log("Hit an obstacle:",score)
score*=3;
console.log("Triple Bonus:",score)
score/=2;
console.log("Penalty Applied:",score)
lives--;
console.log("Loses one life:",lives)
level++;
console.log("Next Level:",level)
let bonus = score>100 && level>=2;
console.log("Bonus:",bonus)
score%=50;
console.log("Leftover points to badges:",score)
let isGameOver=lives==0
let canContinue=!isGameOver;
score **= 2;
console.log("Final Score:", score);
console.log("Final Lives:", lives);
console.log("Final Level:", level);
console.log("Game Over:", isGameOver);
console.log("Can Continue:", canContinue);