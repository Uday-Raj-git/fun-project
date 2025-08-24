document.addEventListener("DOMContentLoaded", () => {
  const typeBtn = document.getElementById("typeBtn");
  const keyboard = document.getElementById("keyboard");
  const displayBox = document.getElementById("displayBox");
  const popup = document.getElementById("popup");
  const emojiBtns = document.querySelectorAll(".emojiBtn");

  // Show keyboard & hide type button
  typeBtn.addEventListener("click", () => {
    typeBtn.classList.add("hidden");
    keyboard.classList.remove("hidden");
  });

  // Add emoji to displayBox & show popup
  emojiBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      displayBox.textContent += btn.textContent;

      // Show popup
      popup.classList.remove("hidden");

      // Hide popup after 1.5 seconds
      setTimeout(() => {
        popup.classList.add("hidden");
      }, 1500);
    });
  });
});

