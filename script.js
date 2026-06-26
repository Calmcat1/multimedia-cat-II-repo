const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", () => {

    // If video is hidden, show it and play it
    if(video.style.display === "none"){
        video.style.display = "block";
        video.play();
        return;
    }

    // If video is paused, play it
    if(video.paused){
        video.play();
    }

    // Otherwise hide it
    else{
        video.pause();
        video.style.display = "none";
    }

});