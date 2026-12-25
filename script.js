const message = document.getElementById("message");

document.getElementById("yesBtn").addEventListener("click", () => {
message.textContent = "Welcome! You confirmed that you are 18 or older.";
message.style.color = "#75e0a0";
});

document.getElementById("noBtn").addEventListener("click", () => {
message.textContent = "Sorry, you cannot continue.";
message.style.color = "#ff7885";
});
