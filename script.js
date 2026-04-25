let count = 0;

const countEl = document.getElementById("count");
const errorEl = document.getElementById("error");
const clearBtn = document.getElementById("clearBtn");

function updateUI() {
  countEl.innerText = count;
  errorEl.style.display = "none";
  if (count > 0) {
    clearBtn.style.display = "inline-block";
  } else {
    clearBtn.style.display = "none";
  }
}

function increment() {
  count++;
  updateUI();
}

function decrement() {
  if (count === 0) {
    errorEl.style.display = "block";
    return;
  }
  count--;
  updateUI();
}

function clearCount() {
  count = 0;
  updateUI();
}

updateUI();
