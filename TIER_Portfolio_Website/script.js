const texts = [
  "TIER หัวจ่ายดีไซน์สุดโฮ่งง 🐶",
  "ตัวแม่พร้อมสั่ง TIER พร้อมเสิร์ฟ 💅",
  "โดนใจทุก GEN ชัดเจนในเลน TIER ✨",
  "TIER เสิร์ฟงานเทสดี QC ผ่าน ✅"
];

const rotator = document.getElementById("rotator");

let index = 0;

function updateText() {

  rotator.style.opacity = 0;

  setTimeout(() => {

    rotator.textContent = texts[index];

    rotator.style.opacity = 1;

    index++;

    if(index >= texts.length){
      index = 0;
    }

  }, 250);

}

rotator.style.transition = "opacity .4s ease";

updateText();

setInterval(updateText,2500);