const lancerDe = function () {
  const nombre = Math.trunc(Math.random() * 6 + 1);
  return nombre;
};

const clickSurBouton = function () {
  const r = lancerDe();
  const audio = new Audio("assets/son.mp3");
  audio.addEventListener("canplaythrough", (event) => {
    audio.play();
  });

  audio.addEventListener("ended", function () {
    const imageDuDe = document.getElementById("imgDe");
    imageDuDe.src = "assets/de" + r + ".svg";
  });
};

const btnLaunch = document.getElementById("btn");
btnLaunch.addEventListener("click", clickSurBouton);
