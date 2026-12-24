function openCard() {
  const card = document.getElementById("christmasCard");
  const envelope = document.querySelector(".envelope");
  const instruction = document.querySelector(".instruction");

  // Show the Christmas card
  card.style.display = "block";

  // Hide the envelope
  envelope.style.display = "none";

  // Change the instruction
  instruction.innerHTML = "🎄 Your Christmas gift is here! ❤️";
  // Falling Snow Animation

  const snowContainer = document.getElementById("snowContainer");

  function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.innerHTML = "❄";

    // Random horizontal position
    snowflake.style.left = Math.random() * 100 + "%";

    // Random snowflake size
    snowflake.style.fontSize = Math.random() * 15 + 10 + "px";

    // Random falling speed
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";

    // Add snowflake to screen
    snowContainer.appendChild(snowflake);

    // Remove snowflake after falling
    setTimeout(() => {
      snowflake.remove();
    }, 10000);
  }

  // Generate snowflakes continuously
  setInterval(createSnowflake, 200);
}
