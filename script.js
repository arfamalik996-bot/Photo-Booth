const video = document.getElementById("video");
const loadingText = document.getElementById("loading");
const downloadBtn = document.getElementById("downloadBtn");
const captureBtn = document.getElementById("captureBtn");
const photo = document.getElementById("photo");
const polaroid = document.getElementById("polaroid");
const caption = document.getElementById("caption");
const canvas = document.getElementById("canvas");

// const arr = ["a", "c", "e"] //size = 3; , arr[2]

const captionsArr = ["✨ Main character energy.",
    "🌸 A tiny moment worth keeping.",
    "☀️ Happiness looks good on you.",
    "🎈 Today's favorite memory.",
    "🌙 Just vibing through life.",
    "📖 Another page in the story.",
    "🍀 Lucky enough to be here.",
    "🚀 Captured before it became legendary.",
    "🎨 Life in full color.",
    "⭐ A picture full of possibilities.",
    "🦋 Small moment, big memories.",
    "🌻 Sunshine in photo form."];

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
    });
    video.srcObject = stream;
    video.addEventListener("loadeddata", () => {
      loadingText.style.display = "none";
    });
  } catch (error) {
    loadingText.textContent = "❌ Unable to access camera";
  }
}

startCamera();

captureBtn.addEventListener("click", () => {
  const context = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  photo.src = canvas.toDataURL("image/png");

  const randomCap = captionsArr[Math.floor(Math.random()*captionsArr.length)];
  caption.textContent = randomCap;

  downloadBtn.disabled = false;
});

downloadBtn.addEventListener("click", async () => {
 try{
   const cardCanvas = await html2canvas(polaroid, {
    scale:2,
    backgroundColor:null
   });

   const image = cardCanvas.toDataURL("image/png");
   const link = document.createElement("a");
   link.href = image;
   link.download = "polaroid-image.png";
   link.click();
 }
 catch(error){
    alert("Can't download the image");
 }
})

