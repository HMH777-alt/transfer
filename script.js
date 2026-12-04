let points = 0n;
let remainings = 0n;
let pointsPerSecond = 1n;
const number = document.getElementById("number");
const PPS = document.getElementById("PPS");
function updateUI() {
    number.textContent = `you have ${points} points`;
};
setInterval(() => {
    points += pointsPerSecond / 10n;
    remainings += pointsPerSecond * 10n;
    if (remainings >= 100n) {
        points++;
        remainings = 0n;
    }
    updateUI()
}, 100)