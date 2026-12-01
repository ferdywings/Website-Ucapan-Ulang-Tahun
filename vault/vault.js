
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. CONFIGURATION
    // ==========================================

    const VAULT_PIN = "011203"; // Ganti dengan PIN rahasiamu
    const MAX_PIN_LENGTH = 6;

    // ==========================================
    // 2. HTML ELEMENTS
    // ==========================================

    const vaultIntro = document.getElementById("vaultIntro");
    const vaultWrapper = document.getElementById("vaultWrapper");
    const vaultDoor = document.getElementById("vaultDoor");

    const pinPanel = document.getElementById("pinPanel");
    const pinDisplay = document.getElementById("pinDisplay");
    const pinDots = document.querySelectorAll(".pin-dot");
    const pinMessage = document.getElementById("pinMessage");

    const keypadButtons = document.querySelectorAll(".keypad-button");
    const unlockButton = document.getElementById("unlockButton");

    const memoryCollection = document.getElementById("memoryCollection");
    const photoGallery = document.getElementById("photoGallery");

    // ==========================================
    // 3. STATE
    // ==========================================

    let enteredPIN = "";
    let isUnlocked = false;
    let isProcessing = false;

    // ==========================================
    // 4. INITIAL ANIMATION
    // ==========================================

    if (typeof gsap !== "undefined") {

        gsap.from(".vault-nav", {
            y: -30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });

        gsap.from(".vault-intro > *", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            delay: 0.2,
            ease: "power3.out"
        });

        gsap.from(".vault-door", {
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            delay: 0.4,
            ease: "back.out(1.5)"
        });

        gsap.from(".pin-panel", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: 0.8,
            ease: "power2.out"
        });

        // Efek cahaya pada pintu brankas
        gsap.to(vaultDoor, {
            boxShadow: "0 0 35px rgba(214, 182, 108, 0.35)",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    // ==========================================
    // 5. PIN DISPLAY
    // ==========================================

    function updatePINDisplay() {

        pinDots.forEach((dot, index) => {

            if (index < enteredPIN.length) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }

        });

    }

    function showMessage(message, type = "normal") {

        pinMessage.textContent = message;

        pinMessage.classList.remove("error", "success");

        if (type === "error") {
            pinMessage.classList.add("error");
        }

        if (type === "success") {
            pinMessage.classList.add("success");
        }

    }

    // ==========================================
    // 6. PIN INPUT
    // ==========================================

    function addDigit(digit) {

        if (isProcessing || isUnlocked) return;

        if (enteredPIN.length >= MAX_PIN_LENGTH) return;

        enteredPIN += digit;

        updatePINDisplay();

        showMessage("Keep going, almost there ♡");

        // Otomatis memeriksa setelah 6 digit
        if (enteredPIN.length === MAX_PIN_LENGTH) {

            setTimeout(() => {
                checkPIN();
            }, 250);

        }

    }

    function clearPIN() {

        if (isProcessing || isUnlocked) return;

        enteredPIN = "";

        updatePINDisplay();

        showMessage("Enter your secret code ♡");

    }

    function deleteDigit() {

        if (isProcessing || isUnlocked) return;

        enteredPIN = enteredPIN.slice(0, -1);

        updatePINDisplay();

        showMessage("Enter your secret code ♡");

    }

    // ==========================================
    // 7. CHECK PIN
    // ==========================================

    function checkPIN() {

        if (isProcessing || isUnlocked) return;

        if (enteredPIN.length !== MAX_PIN_LENGTH) {

            showMessage("Please enter all 6 digits!", "error");

            return;
        }

        if (enteredPIN === VAULT_PIN) {

            showMessage("Correct PIN! Opening our memories ♡", "success");

            openVault();

        } else {

            showMessage("Wrong PIN! Try again ♡", "error");

            if (typeof gsap !== "undefined") {

                gsap.fromTo(
                    pinPanel,
                    { x: -10 },
                    {
                        x: 10,
                        duration: 0.08,
                        repeat: 5,
                        yoyo: true,
                        clearProps: "x",
                        ease: "power1.inOut"
                    }
                );

            }

            enteredPIN = "";

            updatePINDisplay();

        }

    }

    // ==========================================
    // 8. WAIT UNTIL SCROLL FINISHES
    // ==========================================

    function waitForScroll() {

        return new Promise(resolve => {

            let previousPosition = window.scrollY;
            let stableFrames = 0;
            const startTime = performance.now();

            function checkPosition() {

                const currentPosition = window.scrollY;

                if (Math.abs(currentPosition - previousPosition) < 1) {
                    stableFrames++;
                } else {
                    stableFrames = 0;
                }

                previousPosition = currentPosition;

                const elapsed = performance.now() - startTime;

                if (stableFrames >= 8 || elapsed >= 2500) {
                    resolve();
                    return;
                }

                requestAnimationFrame(checkPosition);

            }

            requestAnimationFrame(checkPosition);

        });

    }

    // ==========================================
    // 9. OPEN VAULT
    // ==========================================

    async function openVault() {

        if (isProcessing || isUnlocked) return;

        isProcessing = true;
        isUnlocked = true;

        // Nonaktifkan semua input PIN
        unlockButton.disabled = true;

        keypadButtons.forEach(button => {
            button.disabled = true;
        });

        // Siapkan galeri, tetapi belum tampil
        memoryCollection.hidden = true;

        // Hentikan animasi berulang pada pintu
        if (typeof gsap !== "undefined") {
            gsap.killTweensOf(vaultDoor);
        }

        // Hilangkan panel PIN
        if (typeof gsap !== "undefined") {

            await new Promise(resolve => {

                gsap.to(pinPanel, {
                    opacity: 0,
                    y: -25,
                    duration: 0.5,
                    ease: "power2.inOut",
                    onComplete: resolve
                });

            });

        }

        // Sembunyikan panel PIN melalui class CSS
        vaultIntro.classList.add("unlocked");

        // Tunggu perubahan layout selesai
        await new Promise(resolve => {
            requestAnimationFrame(() => {
                requestAnimationFrame(resolve);
            });
        });

        // ======================================
        // ARAHKAN USER KE POSISI BRANKAS
        // ======================================

        vaultWrapper.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Tunggu sampai scroll benar-benar selesai
        await waitForScroll();

        // Beri sedikit jeda sebelum pintu terbuka
        await new Promise(resolve => setTimeout(resolve, 300));

        // ======================================
        // ANIMASI PINTU BRANKAS
        // ======================================

        if (typeof gsap !== "undefined") {

            gsap.set(vaultDoor, {
                rotationY: 0,
                transformPerspective: 1200,
                transformOrigin: "left center"
            });

            const timeline = gsap.timeline({

                onComplete: function () {

                    vaultDoor.classList.add("opened");

                    showMessage("Welcome to our little world ♡", "success");

                    // Tampilkan galeri
                    memoryCollection.hidden = false;

                    // Animasi judul koleksi
                    gsap.fromTo(
                        ".collection-heading",
                        {
                            opacity: 0,
                            y: 40
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.9,
                            ease: "power3.out"
                        }
                    );

                    // Arahkan pengguna ke galeri
                    setTimeout(() => {

                        memoryCollection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }, 500);

                    isProcessing = false;

                }

            });

            timeline
                .to(vaultDoor, {
                    boxShadow: "0 0 90px rgba(214, 182, 108, 0.8)",
                    duration: 0.6,
                    ease: "power2.out"
                })
                .to(vaultDoor, {
                    rotationY: -115,
                    duration: 2,
                    ease: "power3.inOut"
                });

        } else {

            // Fallback jika GSAP tidak tersedia
            vaultDoor.style.transform = "perspective(1200px) rotateY(-115deg)";

            vaultDoor.classList.add("opened");

            memoryCollection.hidden = false;

            memoryCollection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            isProcessing = false;

        }

    }

    // ==========================================
    // 10. KEYPAD EVENTS
    // ==========================================

    keypadButtons.forEach(button => {

        button.addEventListener("click", function () {

            const digit = this.dataset.key;
            const action = this.dataset.action;

            if (digit !== undefined) {
                addDigit(digit);
            }

            if (action === "clear") {
                clearPIN();
            }

            if (action === "delete") {
                deleteDigit();
            }

        });

    });

    // Tombol Unlock
    unlockButton.addEventListener("click", checkPIN);

    // ==========================================
    // 11. KEYBOARD SUPPORT
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (isProcessing || isUnlocked) return;

        if (/^[0-9]$/.test(event.key)) {

            addDigit(event.key);

        }

        if (event.key === "Backspace") {

            deleteDigit();

        }

        if (event.key === "Escape") {

            clearPIN();

        }

        if (event.key === "Enter") {

            checkPIN();

        }

    });

    // ==========================================
    // 12. PHOTO GALLERY DATA
    // ==========================================

    const vaultPhotos = Array.from({ length: 30 }, (_, index) => {

        const number = String(index + 1).padStart(2, "0");

        return {

            src: `../assets/images/vault/vault-${number}.jpeg`,

            title: `Memory No. ${number}`,

            caption: `A beautiful moment to remember #${number}`

        };

    });

    // ==========================================
    // 13. RENDER PHOTO GALLERY
    // ==========================================

    function renderVaultGallery() {

        if (!photoGallery) return;

        photoGallery.innerHTML = vaultPhotos.map((photo, index) => {

            return `
                <article class="vault-photo-card"
                    style="--photo-index: ${index}">

                    <button
                        class="vault-photo-button"
                        type="button"
                        data-photo-index="${index}"
                        aria-label="View ${photo.title}">

                        <div class="vault-photo-frame">

                            <img
                                src="${photo.src}"
                                alt="${photo.title}"
                                loading="lazy">

                        </div>

                        <div class="vault-photo-info">

                            <span class="vault-photo-number">
                                ${photo.title}
                            </span>

                            <p>${photo.caption}</p>

                        </div>

                    </button>

                </article>
            `;

        }).join("");

    }

    renderVaultGallery();

    // ==========================================
    // 14. LIGHTBOX
    // ==========================================

    const lightbox = document.createElement("div");

    lightbox.className = "vault-lightbox";
    lightbox.id = "vaultLightbox";

    lightbox.setAttribute("aria-hidden", "true");

    lightbox.innerHTML = `

        <button class="lightbox-close"
            type="button"
            aria-label="Close photo preview">
            &times;
        </button>

        <button class="lightbox-prev"
            type="button"
            aria-label="Previous photo">
            &#10094;
        </button>

        <div class="lightbox-content">

            <img class="lightbox-image" src="" alt="">

            <div class="lightbox-caption">

                <h3 class="lightbox-title"></h3>

                <p class="lightbox-description"></p>

            </div>

        </div>

        <button class="lightbox-next"
            type="button"
            aria-label="Next photo">
            &#10095;
        </button>

    `;

    document.body.appendChild(lightbox);

    let currentPhotoIndex = 0;

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const lightboxTitle = lightbox.querySelector(".lightbox-title");
    const lightboxDescription = lightbox.querySelector(".lightbox-description");

    // ==========================================
    // 15. SHOW PHOTO
    // ==========================================

    function showVaultPhoto(index) {

        currentPhotoIndex =
            (index + vaultPhotos.length) % vaultPhotos.length;

        const photo = vaultPhotos[currentPhotoIndex];

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.title;

        lightboxTitle.textContent = photo.title;
        lightboxDescription.textContent = photo.caption;

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        if (typeof gsap !== "undefined") {

            gsap.fromTo(
                ".lightbox-content",
                {
                    scale: 0.85,
                    opacity: 0
                },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out"
                }
            );

        }

    }

    // ==========================================
    // 16. CLOSE LIGHTBOX
    // ==========================================

    function closeVaultLightbox() {

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

    }

    // ==========================================
    // 17. GALLERY CLICK EVENT
    // ==========================================

    photoGallery.addEventListener("click", function (event) {

        const photoButton = event.target.closest(".vault-photo-button");

        if (!photoButton) return;

        const index = Number(photoButton.dataset.photoIndex);

        showVaultPhoto(index);

    });

    // ==========================================
    // 18. LIGHTBOX BUTTON EVENTS
    // ==========================================

    lightbox.querySelector(".lightbox-close")
        .addEventListener("click", closeVaultLightbox);

    lightbox.querySelector(".lightbox-prev")
        .addEventListener("click", function () {

            showVaultPhoto(currentPhotoIndex - 1);

        });

    lightbox.querySelector(".lightbox-next")
        .addEventListener("click", function () {

            showVaultPhoto(currentPhotoIndex + 1);

        });

    // Klik area luar foto untuk menutup
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeVaultLightbox();

        }

    });

    // ==========================================
    // 19. LIGHTBOX KEYBOARD SUPPORT
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeVaultLightbox();
        }

        if (event.key === "ArrowRight") {
            showVaultPhoto(currentPhotoIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showVaultPhoto(currentPhotoIndex - 1);
        }

    });

});
