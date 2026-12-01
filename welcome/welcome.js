
document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        console.error("GSAP belum berhasil dimuat.");
        return;
    }

    // ==================================
    // INTRO ANIMATION
    // ==================================

    const intro = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    intro
        .from(".welcome-label", {
            opacity: 0,
            y: 25,
            duration: 0.8
        })
        .from(".welcome-title", {
            opacity: 0,
            y: 35,
            duration: 1
        }, "-=0.4")
        .from(".welcome-description", {
            opacity: 0,
            y: 20,
            duration: 0.8
        }, "-=0.5")
        .from(".start-button", {
            opacity: 0,
            scale: 0.7,
            duration: 0.7
        }, "-=0.4")
        .from(".welcome-footer", {
            opacity: 0,
            duration: 0.6
        }, "-=0.3");


    // ==================================
    // ANIMAL ENTRANCE ANIMATION
    // ==================================

    const animals = gsap.utils.toArray(".animal");

    animals.forEach((animal, index) => {

        const isLeft = animal.classList.contains("animal-elephant") ||
                       animal.classList.contains("animal-lion");

        // Arah kemunculan hewan
        const startX = isLeft ? -100 : 100;

        gsap.fromTo(animal,
            {
                opacity: 0,
                x: startX,
                scale: 0.65,
                rotation: isLeft ? -12 : 12
            },
            {
                opacity: 1,
                x: 0,
                scale: 1,
                rotation: 0,
                duration: 1.5,
                delay: 0.3 + (index * 0.2),
                ease: "back.out(1.5)"
            }
        );

    });


    // ==================================
    // SUBTLE ANIMAL MOVEMENT
    // Horizontal movement only
    // ==================================

    animals.forEach((animal, index) => {

        const direction = index % 2 === 0 ? 1 : -1;

        gsap.to(animal, {
            x: direction * 7,
            rotation: direction * 2,
            duration: 2.5 + (index * 0.3),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 2 + (index * 0.25)
        });

    });


    // ==================================
    // DECORATIVE LEAVES
    // ==================================

    gsap.from(".leaf", {
        opacity: 0,
        scale: 0.5,
        rotation: -25,
        duration: 1,
        stagger: 0.2,
        delay: 0.5,
        ease: "back.out(1.7)"
    });


    // ==================================
    // BUTTERFLY ANIMATION
    // ==================================

    gsap.from(".butterfly", {
        opacity: 0,
        scale: 0.5,
        duration: 1,
        stagger: 0.3,
        delay: 0.8
    });

    gsap.to(".butterfly-one", {
        x: 25,
        rotation: 12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".butterfly-two", {
        x: -20,
        rotation: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });


    // ==================================
    // BUTTON HOVER EFFECT
    // ==================================

    const startButton = document.getElementById("startButton");

    if (startButton) {

        startButton.addEventListener("mouseenter", function () {
            gsap.to(startButton, {
                scale: 1.07,
                duration: 0.3,
                ease: "back.out(2)"
            });
        });

        startButton.addEventListener("mouseleave", function () {
            gsap.to(startButton, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });


        // ==================================
        // BUTTON CLICK / NAVIGATION
        // ==================================

        startButton.addEventListener("click", function () {

            gsap.to(".welcome-content", {
                opacity: 0,
                y: -25,
                duration: 0.5,
                ease: "power2.in",
                onComplete: function () {
                    window.location.href = "../login/login.html";
                }
            });

        });

    }

});
