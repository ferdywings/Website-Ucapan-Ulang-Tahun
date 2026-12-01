
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. HERO ANIMATION
    ====================================== */

    if (typeof gsap !== "undefined") {

        const heroTimeline = gsap.timeline();

        heroTimeline
            .from(".navbar", {
                opacity: 0,
                y: -25,
                duration: 0.8,
                ease: "power2.out"
            })

            .from(".hero-subtitle", {
                opacity: 0,
                y: 20,
                duration: 0.5
            })

            .from(".hero-content h1", {
                opacity: 0,
                y: 35,
                duration: 0.7,
                ease: "back.out(1.5)"
            })

            .from(".hero-description", {
                opacity: 0,
                y: 20,
                duration: 0.5
            })

            .from(".primary-button", {
                opacity: 0,
                scale: 0.8,
                duration: 0.5,
                ease: "back.out(1.7)"
            })

            .from(".hero-photo-wrapper", {
                opacity: 0,
                x: 50,
                rotation: 10,
                duration: 1,
                ease: "power3.out"
            }, "-=0.5");

    }


    /* =====================================
       2. SCROLL REVEAL ANIMATION
    ====================================== */

    if (
        typeof gsap !== "undefined" &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.registerPlugin(ScrollTrigger);

        // Section headings
        gsap.utils.toArray(".section-heading").forEach(element => {

            gsap.from(element, {
                opacity: 0,
                y: 40,
                duration: 0.8,

                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    once: true
                }
            });

        });


        // Envelope reveal
        if (document.querySelector(".letter-container")) {

            gsap.from(".letter-container", {
                opacity: 0,
                y: 45,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".letter-container",
                    start: "top 85%",
                    once: true
                }
            });

        }


        // Memory cards
        if (document.querySelector(".memory-card")) {

            gsap.from(".memory-card", {
                opacity: 0,
                y: 50,
                scale: 0.9,
                duration: 0.7,
                stagger: 0.15,

                scrollTrigger: {
                    trigger: ".memory-gallery",
                    start: "top 85%",
                    once: true
                }
            });

        }


        // Surprise content
        if (document.querySelector(".surprise-content")) {

            gsap.from(".surprise-content", {
                opacity: 0,
                y: 40,
                duration: 0.8,

                scrollTrigger: {
                    trigger: ".surprise-content",
                    start: "top 85%",
                    once: true
                }
            });

        }

    }


    /* =====================================
       3. INTERACTIVE LOVE LETTER
    ====================================== */

    const envelope =
        document.getElementById("envelope");

    const envelopeFlap =
        document.getElementById("envelopeFlap");

    const letterCard =
        document.getElementById("letterCard");

    const loveSeal =
        document.getElementById("loveSeal");

    const envelopeInstruction =
        document.getElementById("envelopeInstruction");

    const letterContainer =
        document.getElementById("letterContainer");


    if (
        envelope &&
        envelopeFlap &&
        letterCard &&
        loveSeal &&
        envelopeInstruction &&
        letterContainer
    ) {

        let letterOpened = false;

        // Initial state
        if (typeof gsap !== "undefined") {

            gsap.set(letterCard, {
                autoAlpha: 0,
                y: 0,
                scale: 0.95
            });

            gsap.set(envelopeFlap, {
                rotationX: 0,
                transformOrigin: "top center"
            });

        }


        loveSeal.addEventListener("click", function () {

            // Prevent repeated clicks
            if (letterOpened) {
                return;
            }

            letterOpened = true;

            loveSeal.disabled = true;

            envelopeInstruction.textContent =
                "Opening a special letter for you... ♡";


            // GSAP animation
            if (typeof gsap !== "undefined") {

                const isMobile = window.innerWidth <= 600;

                const letterTimeline = gsap.timeline({

                    onComplete: function () {

                        envelope.classList.add("opened");
                        letterContainer.classList.add("letter-open");

                        envelopeInstruction.textContent =
                            "A little message, written with love ♡";

                        letterCard.style.overflowY = "auto";

                    }

                });


                // 1. Heart seal disappears
                letterTimeline.to(loveSeal, {
                    scale: 0,
                    rotation: 180,
                    opacity: 0,
                    duration: 0.4,
                    ease: "back.in(2)"
                });


                // 2. Envelope flap opens
                letterTimeline.to(envelopeFlap, {
                    rotationX: 180,
                    duration: 0.8,
                    ease: "power2.inOut",
                    zIndex: 1
                }, "-=0.05");


                // 3. Letter comes out of envelope
                letterTimeline.to(letterCard, {

                    autoAlpha: 1,

                    y: isMobile ? -155 : -185,

                    x: 0,

                    scale: 1,

                    width: isMobile ? "100%" : "600px",

                    height: isMobile ? "480px" : "480px",

                    left: isMobile ? "0%" : "-10%",

                    top: "0%",

                    zIndex: 8,

                    duration: 1.2,

                    ease: "power3.out"

                }, "-=0.15");


                // 4. Small finishing animation
                letterTimeline.fromTo(letterCard, {

                    rotation: -1

                }, {

                    rotation: 0,

                    duration: 0.35,

                    ease: "power2.out"

                }, "-=0.2");


            } else {

                // Fallback without GSAP
                envelope.classList.add("opened");
                letterContainer.classList.add("letter-open");

                envelopeFlap.style.transform =
                    "rotateX(180deg)";

                letterCard.style.visibility = "visible";
                letterCard.style.opacity = "1";
                letterCard.style.position = "relative";
                letterCard.style.width = "100%";
                letterCard.style.height = "auto";

                loveSeal.style.display = "none";

                envelopeInstruction.textContent =
                    "A little message, written with love ♡";

            }

        });

    }


    /* =====================================
       4. SURPRISE BUTTON
    ====================================== */

    const surpriseButton =
        document.getElementById("surpriseButton");

    const surpriseMessage =
        document.getElementById("surpriseMessage");

    if (surpriseButton && surpriseMessage) {

        surpriseButton.addEventListener("click", function () {

            if (surpriseMessage.classList.contains("show")) {
                return;
            }

            surpriseMessage.classList.add("show");
            surpriseMessage.style.display = "block";

            surpriseButton.textContent =
                "Surprise Opened! ♡";

            surpriseButton.disabled = true;

            if (typeof gsap !== "undefined") {

                gsap.fromTo(
                    surpriseMessage,
                    {
                        opacity: 0,
                        y: 25,
                        scale: 0.9
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.7,
                        ease: "back.out(1.7)"
                    }
                );

            } else {

                surpriseMessage.style.opacity = "1";

            }

        });

    }


    /* =====================================
       5. LOCAL MUSIC PLAYER
    ====================================== */

    const music =
        document.getElementById("birthdayMusic");

    const playButton =
        document.getElementById("playMusic");

    const musicStatus =
        document.getElementById("musicStatus");

    const musicPlayer =
        document.getElementById("musicPlayer");

    const toggleMusicPanel =
        document.getElementById("toggleMusicPanel");


    // Play and Pause
    if (music && playButton) {

        playButton.addEventListener("click", function () {

            if (music.paused) {

                music.play()
                    .then(function () {

                        playButton.textContent =
                            "❚❚ Pause Music";

                        musicStatus.textContent =
                            "Now Playing ♡";

                    })
                    .catch(function () {

                        musicStatus.textContent =
                            "Lagu tidak dapat diputar. Periksa file musik.";

                    });

            } else {

                music.pause();

                playButton.textContent =
                    "▶ Play Music";

                musicStatus.textContent =
                    "Music Paused";

            }

        });


        // Update when music starts
        music.addEventListener("play", function () {

            playButton.textContent =
                "❚❚ Pause Music";

            musicStatus.textContent =
                "Now Playing ♡";

        });


        // Update when music is paused
        music.addEventListener("pause", function () {

            if (!music.ended) {

                playButton.textContent =
                    "▶ Play Music";

                musicStatus.textContent =
                    "Music Paused";

            }

        });


        // Update when music ends
        music.addEventListener("ended", function () {

            playButton.textContent =
                "▶ Play Music";

            musicStatus.textContent =
                "Song Finished ♡";

        });


        // Detect missing or invalid audio file
        music.addEventListener("error", function () {

            musicStatus.textContent =
                "File lagu tidak ditemukan atau format tidak didukung.";

            playButton.textContent =
                "Music Unavailable";

        });

    }


    /* =====================================
       6. COLLAPSE MUSIC PLAYER
    ====================================== */

    if (toggleMusicPanel && musicPlayer) {

        toggleMusicPanel.addEventListener("click", function () {

            musicPlayer.classList.toggle("collapsed");

            if (musicPlayer.classList.contains("collapsed")) {

                toggleMusicPanel.textContent = "♫";

                toggleMusicPanel.setAttribute(
                    "aria-label",
                    "Expand music player"
                );

            } else {

                toggleMusicPanel.textContent = "−";

                toggleMusicPanel.setAttribute(
                    "aria-label",
                    "Minimize music player"
                );

            }

        });

    }

});
