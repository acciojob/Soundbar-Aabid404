//your JS code here. If required.
// List of sound file names (must exist in "sounds" folder)
const sounds = ["applause", "boo", "gasp", "tata", "victory", "wrong",];

// Get buttons container
const buttonsDiv = document.getElementById("buttons");

// Create buttons dynamically
sounds.forEach(sound => {
  const btn = document.createElement("button");
  btn.classList.add("btn");
  btn.innerText = sound;

  btn.addEventListener("click", () => {
    stopSounds(); // stop any playing sound
    const audio = new Audio(`sounds/${sound}.mp3`);
    audio.play();
    currentAudio = audio;
  });

  buttonsDiv.appendChild(btn);
});

// Create stop button
const stopBtn = document.createElement("button");
stopBtn.classList.add("stop");
stopBtn.innerText = "Stop";

let currentAudio = null;

// Stop functionality
stopBtn.addEventListener("click", () => {
  stopSounds();
});

buttonsDiv.appendChild(stopBtn);

// Helper to stop all sounds
function stopSounds() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0; // reset
    currentAudio = null;
  }
}
