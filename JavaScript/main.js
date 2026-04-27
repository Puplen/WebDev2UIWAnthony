function openGenre(evt, Genre) {
  var i, MusicTab, GenreTabs;
  var content = document.getElementById(Genre);

  // If the clicked tab is already active, hide it and remove active class
  if (evt.currentTarget.className.includes("active")) {
    content.style.display = "none";
    evt.currentTarget.className = evt.currentTarget.className.replace(
      " active",
      ""
    );
    stopSamples(Genre);
    return;
  }

  // Otherwise, hide all tabs
  MusicTab = document.getElementsByClassName("MusicTab");
  for (i = 0; i < MusicTab.length; i++) {
    MusicTab[i].style.display = "none";
  }

  // Remove active class from all tablinks
  GenreTabs = document.getElementsByClassName("GenreTabs");
  for (i = 0; i < GenreTabs.length; i++) {
    GenreTabs[i].className = GenreTabs[i].className.replace(" active", "");
  }

  // Show the selected tab and mark as active
  content.style.display = "block";
  evt.currentTarget.className += " active";

  playsample(Genre);
}

//* function to play specifc music while specific tab is open
function playsample(Genre) {
  stopSamples();
  if (Genre === "KRock") {
    let audio = document.getElementById("KRockSample");
    audio.currentTime = 100;
    audio.play();
  }
  if (Genre === "BrokenHeart") {
    let audio = document.getElementById("BrokenHeartSample");
    audio.currentTime = 34.2;
    audio.play();
  }
  if (Genre === "KPop") {
    let audio = document.getElementById("KPopSample");
    audio.currentTime = 40;
    audio.play();
  }
}

//*Stops all Audio samples?
function stopSamples() {
  let allAudio = document.querySelectorAll("audio");
  allAudio.forEach((a) => {
    a.pause();
  });
}
