const songs = [
    {  src: "song/booba_arc_en_ciel_audio.mp3" },
    {  src: "song/ed_sheeran.mp3"},
    {  src: "song/elia_autour_de_toi.mp3"},
    {  src: "song/foreigner_i_want_to_know_what_love_is.mp3"},
    {  src: "song/john_legend_all_of_me.mp3"}
];

const audio = document.getElementById('audio')
const play = document.getElementById('play')
const prev = document.getElementById('prev')
const next = document.getElementById('next')
const songList = document.getElementById('songList')

let current= 0;
let isplay = false;

songs.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = song.title;
    li.addEventListener ('click',() => playsong(index));
    songList.appendChild(li);
});
function playsong(index) {
    current = index;
    audio.src = songs[index].src;
    audio.play();
    isplay = true;
    play.innerHTML = '<i class="bi bi-pause-fill"></i>';
}
play.addEventListener('click',() => {
    if(isplay) {
        audio.pause();
        isplay = false;
        play.innerHTML = '<i class="bi bi-play-fill"></i>';
    }
    else {
        audio.play();
        isplay = true;
         play.innerHTML = '<i class="bi bi-pause-fill"></i>';    }
});
next.addEventListener('click',() => {
    current = (current + 1) % songs.length;
    playsong(current);
});
prev.addEventListener('click',() => {
     current = (current - 1 +  songs.length) % songs.length;
     playsong(current);

});
audio.addEventListener('ended', () => {
    current = (current + 1) % songs.length;
    playsong(current);
});
playsong(0);
function sendToWhatsApp() {
    const monNumero = "2290147033215"; 

    const message = document.getElementById("userMessage").value;

    if (message.trim() === "") {
        alert("Veuillez écrire quelque chose avant d'envoyer.");
        return;
    }

    const messageEncode = encodeURIComponent(message);

    const urlWhatsApp = `https://wa.me/${monNumero}?text=${messageEncode}`;

    window.open(urlWhatsApp, '_blank');
}