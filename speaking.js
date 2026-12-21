const sampleSentence = document.getElementById("sampleSentence");
const speakSample = document.getElementById("speakSample");
const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");
const playRecord = document.getElementById("playRecord");

let mediaRecorder;
let audioChunks = [];

speakSample.addEventListener("click", function () {
  if (!window.speechSynthesis) {
    alert("Trình duyệt không hỗ trợ đọc tiếng Pháp");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(sampleSentence.textContent);
  utterance.lang = "fr-FR";
  speechSynthesis.speak(utterance);
});

recordBtn.addEventListener("click", async function () {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = function (event) {
      audioChunks.push(event.data);
    };

    mediaRecorder.onstop = function () {
      const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(audioBlob);
      playRecord.src = audioUrl;
    };

    mediaRecorder.start();
    alert("Đang ghi âm...");
  } catch (error) {
    alert("Không mở được micro. Hãy cấp quyền cho trình duyệt.");
  }
});

stopBtn.addEventListener("click", function () {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
  }
});
