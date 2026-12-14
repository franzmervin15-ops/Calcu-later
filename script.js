const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistory");
const themeToggle = document.getElementById("themeToggle");

let history = JSON.parse(localStorage.getItem("calcuLaterHistory") || "[]");
