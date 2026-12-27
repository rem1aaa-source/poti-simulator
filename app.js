
let hunger = 78;
let joy = 86;
let clean = 72;
let coins = 12;

const messages = {
  feed: "М-м-м, вкуснятина! 🍗",
  play: "Ура! Давай играть! 🎾",
  wash: "Теперь я чистенький! 🛁",
  sleep: "Хр-р-р... сладких снов 💤"
};

function updateStats() {
  document.getElementById("hungerText").textContent = hunger + "%";
  document.getElementById("joyText").textContent = joy + "%";
  document.getElementById("cleanText").textContent = clean + "%";

  document.getElementById("hungerBar").value = hunger;
  document.getElementById("joyBar").value = joy;
  document.getElementById("cleanBar").value = clean;

  document.getElementById("coins").textContent = coins;
}

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "feed") {
      hunger = Math.min(100, hunger + 20);
      coins = Math.max(0, coins - 2);
    }

    if (action === "play") {
      joy = Math.min(100, joy + 20);
      hunger = Math.max(0, hunger - 8);
    }

    if (action === "wash") {
      clean = Math.min(100, clean + 25);
      coins = Math.max(0, coins - 1);
    }

    if (action === "sleep") {
      hunger = Math.max(0, hunger - 5);
      joy = Math.min(100, joy + 10);
    }

    document.getElementById("bubble").textContent = messages[action];
    updateStats();
  });
});

updateStats();

// Подключаем офлайн-режим
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}
