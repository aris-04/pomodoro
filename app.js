document.addEventListener("DOMContentLoaded", () => {
  
  const bells = new Audio("./sounds/bell.wav");
  const startBtn = document.querySelector(".btn-start");
  const session = document.querySelector(".minutes");
  const quoteDisplay = document.getElementById("quote-display");
  
  let myInterval;
  let state = true;

  // Aesthetic Motivational Quotes
  const quotes = [
    "Embrace the quiet.",
    "Small steps, beautiful results.",
    "Lost in focus, found in peace.",
    "Breathe in magic, breathe out doubt.",
    "Your potential is endless.",
    "Just you and your goals.",
    "Romanticize your study time 🎀"
  ];

  // Function to change the quote
  const changeQuote = () => {
    // Fade out
    quoteDisplay.style.opacity = 0;
    
    setTimeout(() => {
      // Pick a random quote
      const randomIndex = Math.floor(Math.random() * quotes.length);
      quoteDisplay.textContent = quotes[randomIndex];
      // Fade back in
      quoteDisplay.style.opacity = 1;
    }, 500); // Wait half a second for the fade out to finish
  };

  const appTimer = () => {
    const sessionAmount = Number.parseInt(session.textContent);

    if (state) {
      state = false;
      let totalSeconds = sessionAmount * 60;
      
      // Change quote when session starts
      changeQuote();

      const updateSeconds = () => {
        const minuteDiv = document.querySelector(".minutes");
        const secondDiv = document.querySelector(".seconds");

        totalSeconds--;

        let minutesLeft = Math.floor(totalSeconds / 60);
        let secondsLeft = totalSeconds % 60;

        if (secondsLeft < 10) {
          secondDiv.textContent = "0" + secondsLeft;
        } else {
          secondDiv.textContent = secondsLeft;
        }

        if (minutesLeft < 10) {
          minuteDiv.textContent = "0" + minutesLeft;
        } else {
          minuteDiv.textContent = minutesLeft;
        }

        if (minutesLeft === 0 && secondsLeft === 0) {
          bells.play().catch(e => console.log("Audio play failed:", e));
          clearInterval(myInterval);
          state = true; 
          quoteDisplay.textContent = "Session complete. Take a breath ✨";
        }
      };

      updateSeconds();
      myInterval = setInterval(updateSeconds, 1000);
      
    } else {
      alert("You are already focusing! Keep going ✨");
    }
  };

  if (startBtn) {
    startBtn.addEventListener("click", appTimer);
  } else {
    console.error("🚨 Start button not found!");
  }

});