const player = document.getElementById('audioPlayer');
const displaySong = document.getElementById('currentSong');
const displayArtist = document.getElementById('currentArtist');
const playButton = document.querySelector('.play-btn');

const songs = [
    { file: 'song1.mp3', title: 'Song Title 1', artist: 'Artist 1' },
    { file: 'song2.mp3', title: 'Song Title 2', artist: 'Artist 2' },
    { file: 'song3.mp3', title: 'Song Title 3', artist: 'Artist 3' }
];

let currentIndex = 0;
let isPlaying = false;

function playSong(index) {
    currentIndex = index;
    player.src = songs[currentIndex].file;
    player.play();
    isPlaying = true;
    playButton.textContent = '⏸';
    displaySong.textContent = songs[currentIndex].title;
    displayArtist.textContent = songs[currentIndex].artist;
}

function togglePlay() {
    if (isPlaying) {
        player.pause();
        isPlaying = false;
        playButton.textContent = '▶';
    } else {
        player.play();
        isPlaying = true;
        playButton.textContent = '⏸';
    }
}

function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    playSong(currentIndex);
}

function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    playSong(currentIndex);
}
