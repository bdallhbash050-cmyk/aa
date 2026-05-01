<script>
function openCard(el){
    el.classList.toggle('open');

    let audio = document.getElementById("bgmusic");

    if(el.classList.contains("open")){
        audio.play();
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}
</script>