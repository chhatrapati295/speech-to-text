// Speech Recognition Setup
let recognition;
let isRecording = false;
let finalTranscript = "";
let interimTranscript = "";

// DOM Elements
const recordBtn = document.getElementById("recordBtn");
const transcriptText = document.getElementById("transcriptText");
const placeholder = document.getElementById("placeholder");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const status = document.getElementById("status");
const notification = document.getElementById("notification");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

// Options
const autoCapitalize = document.getElementById("autoCapitalize");
const addTimestamp = document.getElementById("addTimestamp");
const addBullets = document.getElementById("addBullets");

// Initialize Speech Recognition
function initSpeechRecognition() {
  console.log("Initializing speech recognition...");

  if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    console.log("Speech recognition initialized successfully");

    recognition.onstart = () => {
      console.log("Recording started!");
      isRecording = true;
      updateRecordingUI(true);
      showNotification("Recording started...", "success");
    };

    recognition.onresult = (event) => {
      interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      updateTranscript();
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      console.error("Error event:", event);
      let errorMessage = "Error occurred";

      switch (event.error) {
        case "no-speech":
          errorMessage = "No speech detected. Please try again.";
          break;
        case "audio-capture":
          errorMessage = "Microphone not found or not accessible.";
          break;
        case "not-allowed":
          errorMessage =
            "Microphone permission denied. Please allow microphone access.";
          break;
        case "network":
          errorMessage = "Network error occurred.";
          break;
        default:
          errorMessage = `Error: ${event.error}`;
      }

      showNotification(errorMessage, "error");
      stopRecording();
    };

    recognition.onend = () => {
      console.log("Recognition ended. isRecording:", isRecording);
      if (isRecording) {
        // Restart if still supposed to be recording
        console.log("Restarting recognition...");
        try {
          recognition.start();
        } catch (error) {
          console.error("Error restarting recognition:", error);
        }
      } else {
        updateRecordingUI(false);
      }
    };
  } else {
    console.error("Speech recognition not supported");
    showNotification(
      "Speech recognition not supported in this browser",
      "error"
    );
    recordBtn.disabled = true;
  }
}

// Update Recording UI
function updateRecordingUI(recording) {
  if (recording) {
    recordBtn.classList.add("recording");
    recordBtn.querySelector(".text").textContent = "Stop Recording";
    recordBtn.querySelector(".icon").textContent = "⏹️";
    status.classList.add("recording");
    status.textContent = "Recording... Speak now";
  } else {
    recordBtn.classList.remove("recording");
    recordBtn.querySelector(".text").textContent = "Start Recording";
    recordBtn.querySelector(".icon").textContent = "🎤";
    status.classList.remove("recording");
    status.textContent = "Ready to record";
  }
}

// Format text based on options
function formatText(text) {
  if (!text) return "";

  let formatted = text.trim();

  // Auto-capitalize sentences
  if (autoCapitalize.checked) {
    formatted = formatted.replace(/(^\w|\.\s+\w)/gm, (match) =>
      match.toUpperCase()
    );
  }

  // Format as bullet points (split by periods or "new line" spoken command)
  if (addBullets.checked) {
    // Split by periods or the phrase "new line"
    const sentences = formatted
      .split(/\.\s+|new line/gi)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (sentences.length > 1) {
      formatted = sentences.map((s) => `• ${s}`).join("\n");
    } else {
      formatted = `• ${formatted}`;
    }
  }

  // Add timestamp
  if (addTimestamp.checked && formatted) {
    const now = new Date();
    const timestamp = now.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    formatted = `[${timestamp}]\n\n${formatted}`;
  }

  return formatted;
}

// Update transcript display
function updateTranscript() {
  const fullText = finalTranscript + interimTranscript;
  const formattedText = formatText(fullText);

  transcriptText.textContent = formattedText;

  if (fullText.trim()) {
    placeholder.style.display = "none";
    copyBtn.disabled = false;
    clearBtn.disabled = false;
    saveBtn.disabled = false;
  }

  updateStats(fullText);
}

// Update word and character count
function updateStats(text) {
  const trimmedText = text.trim();
  const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
  const chars = trimmedText.length;

  wordCount.textContent = words;
  charCount.textContent = chars;
}

// Start/Stop Recording
function toggleRecording() {
  console.log("Toggle recording clicked. Current state:", isRecording);
  console.log("Recognition object:", recognition);

  if (!recognition) {
    showNotification("Speech recognition not initialized", "error");
    console.error("Recognition not initialized!");
    return;
  }

  if (isRecording) {
    stopRecording();
  } else {
    startRecording();
  }
}

function startRecording() {
  console.log("Starting recording...");

  // Check if microphone permission is available
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(() => {
        console.log("Microphone permission granted");
        try {
          recognition.start();
          console.log("Recognition.start() called successfully");
        } catch (error) {
          console.error("Error starting recognition:", error);
          showNotification(
            "Failed to start recording: " + error.message,
            "error"
          );
        }
      })
      .catch((error) => {
        console.error("Microphone permission denied:", error);
        showNotification(
          "Microphone access denied. Please allow microphone permission in your browser settings.",
          "error"
        );
      });
  } else {
    try {
      recognition.start();
      console.log("Recognition.start() called successfully");
    } catch (error) {
      console.error("Error starting recognition:", error);
      showNotification("Failed to start recording: " + error.message, "error");
    }
  }
}

function stopRecording() {
  isRecording = false;
  if (recognition) {
    recognition.stop();
  }
  updateRecordingUI(false);
  showNotification("Recording stopped", "success");
}

// Copy to clipboard
async function copyToClipboard() {
  const text = transcriptText.textContent;

  try {
    await navigator.clipboard.writeText(text);
    showNotification("Copied to clipboard! ✓", "success");
  } catch (error) {
    // Fallback method
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showNotification("Copied to clipboard! ✓", "success");
    } catch (err) {
      showNotification("Failed to copy text", "error");
    }
    document.body.removeChild(textarea);
  }
}

// Clear transcript
function clearTranscript() {
  finalTranscript = "";
  interimTranscript = "";
  transcriptText.textContent = "";
  placeholder.style.display = "block";
  copyBtn.disabled = true;
  clearBtn.disabled = true;
  saveBtn.disabled = true;
  updateStats("");
  showNotification("Text cleared", "success");
}

// Save to file
function saveToFile() {
  const text = transcriptText.textContent;
  const date = new Date().toISOString().split("T")[0];
  const filename = `work-log-${date}.txt`;

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);

  showNotification("File saved! 💾", "success");
}

// Show notification
function showNotification(message, type = "success") {
  notification.textContent = message;
  notification.className = "notification";
  if (type === "error") {
    notification.classList.add("error");
  }
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

// Event Listeners
console.log("Setting up event listeners...");
console.log("Record button:", recordBtn);

if (recordBtn) {
  recordBtn.addEventListener("click", toggleRecording);
  console.log("Record button click listener added");
} else {
  console.error("Record button not found!");
}

copyBtn.addEventListener("click", copyToClipboard);
clearBtn.addEventListener("click", clearTranscript);
saveBtn.addEventListener("click", saveToFile);

// Re-format when options change
autoCapitalize.addEventListener("change", () => {
  if (finalTranscript) updateTranscript();
});

addTimestamp.addEventListener("change", () => {
  if (finalTranscript) updateTranscript();
});

addBullets.addEventListener("change", () => {
  if (finalTranscript) updateTranscript();
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + Space to toggle recording
  if ((e.ctrlKey || e.metaKey) && e.code === "Space") {
    e.preventDefault();
    toggleRecording();
  }
  // Ctrl/Cmd + C when focused on container to copy
  if ((e.ctrlKey || e.metaKey) && e.key === "c" && !copyBtn.disabled) {
    copyToClipboard();
  }
});

// Check microphone permissions
async function checkMicrophonePermission() {
  try {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop()); // Stop the stream immediately
      console.log("Microphone permission is available");
      return true;
    }
    return false;
  } catch (error) {
    console.log("Microphone permission check failed:", error);
    return false;
  }
}

// Initialize on load
document.addEventListener("DOMContentLoaded", async () => {
  console.log("DOM Content Loaded - Initializing...");
  console.log("All DOM elements:", {
    recordBtn,
    transcriptText,
    placeholder,
    copyBtn,
    clearBtn,
    saveBtn,
    status,
    notification,
    wordCount,
    charCount,
  });

  // Check microphone permission first
  const hasMicPermission = await checkMicrophonePermission();
  if (!hasMicPermission) {
    showNotification(
      "⚠️ Microphone access required. Please allow microphone permission when prompted.",
      "error"
    );
  }

  initSpeechRecognition();
  updateStats("");

  console.log("Initialization complete. Recognition:", recognition);
});

// Handle visibility change (pause recording when popup is closed)
document.addEventListener("visibilitychange", () => {
  if (document.hidden && isRecording) {
    // Optionally stop recording when popup is hidden
    // stopRecording();
  }
});
