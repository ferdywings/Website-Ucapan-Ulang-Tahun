
document.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("birthdayMusic");
    const player = document.getElementById("musicPlayer");
    const playButton = document.getElementById("playMusic");
    const statusText = document.getElementById("musicStatus");
    const toggleButton = document.getElementById("toggleMusicPanel");

    if (!music || !player || !playButton) return;

    const STORAGE_KEY = "birthdayMusicState";

    function saveMusicState() {
        const state = {
            currentTime: music.currentTime || 0,
            isPlaying: !music.paused && !music.ended,
            volume: music.volume
        };

        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function updatePlayer() {
        const playing = !music.paused && !music.ended;

        playButton.textContent = playing ? "Ⅱ" : "▶";

        if (statusText) {
            statusText.textContent = playing
                ? "Now Playing"
                : "Music Paused";
        }
    }

    async function playMusic() {
        try {
            await music.play();
            updatePlayer();
            saveMusicState();
        } catch (error) {
            updatePlayer();
            console.warn("Browser belum mengizinkan pemutaran otomatis:", error);
        }
    }

    function pauseMusic() {
        music.pause();
        updatePlayer();
        saveMusicState();
    }

    // Tombol Play / Pause
    playButton.addEventListener("click", () => {
        if (music.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    });

    // Minimalkan / tampilkan music player
    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            player.classList.toggle("collapsed");
        });
    }

    // Simpan posisi lagu secara berkala
    music.addEventListener("timeupdate", saveMusicState);

    music.addEventListener("play", updatePlayer);
    music.addEventListener("pause", updatePlayer);

    // Pulihkan posisi dan status musik dari halaman sebelumnya
    const savedState = sessionStorage.getItem(STORAGE_KEY);

    if (savedState) {
        try {
            const state = JSON.parse(savedState);

            if (typeof state.currentTime === "number") {
                music.addEventListener("loadedmetadata", () => {
                    if (Number.isFinite(music.duration)) {
                        music.currentTime = Math.min(
                            state.currentTime,
                            music.duration
                        );
                    }

                    if (state.isPlaying) {
                        playMusic();
                    }

                    updatePlayer();
                }, { once: true });
            }

            if (typeof state.volume === "number") {
                music.volume = Math.max(0, Math.min(1, state.volume));
            }
        } catch (error) {
            console.warn("Gagal memulihkan status musik:", error);
        }
    }

    // Simpan sebelum berpindah halaman
    window.addEventListener("pagehide", saveMusicState);

    // Simpan juga ketika pengguna menekan navigasi
    document.querySelectorAll('a[href]').forEach(link => {
        link.addEventListener("click", saveMusicState);
    });

    updatePlayer();
});
