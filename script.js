let count = 0;
let savedCounts = [];

const countEl = document.getElementById("count");
const savedCountsEl = document.getElementById("saved-counts");

document.getElementById("increment-btn").addEventListener("click", () => {
    count++;
    countEl.textContent = count;
});

document.getElementById("save-btn").addEventListener("click", () => {
    savedCounts.push(count);
    savedCountsEl.textContent = "Saved Counts: " + savedCounts.join(", ");
    count = 0;
    countEl.textContent = count;
});
