
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // SECRET CODE
    // ==================================

    const SECRET_CODE = "011203";

    let enteredCode = "";
    let isProcessing = false;

    // Login elements
    const pinBoxes = document.querySelectorAll(".pin-box");
    const numberButtons = document.querySelectorAll("[data-number]");

    const clearButton = document.getElementById("clearButton");
    const deleteButton = document.getElementById("deleteButton");
    const unlockButton = document.getElementById("unlockButton");

    // Popup elements
    const wrongPopup = document.getElementById("wrongPopup");
    const popupCard = document.getElementById("popupCard");
    const tryAgainButton = document.getElementById("tryAgainButton");


    // ==================================
    // UPDATE PIN DISPLAY
    // ==================================

    function updateDisplay() {

        pinBoxes.forEach((box, index) => {

            box.textContent = enteredCode[index] ? "●" : "";

            box.classList.toggle(
                "filled",
                index < enteredCode.length
            );

            box.classList.toggle(
                "active",
                index === enteredCode.length
            );

        });

    }


    // ==================================
    // ADD NUMBER
    // ==================================

    function addNumber(number) {

        if (isProcessing || wrongPopup.classList.contains("show")) {
            return;
        }

        if (enteredCode.length >= 6) {
            return;
        }

        enteredCode += number;

        updateDisplay();

        if (typeof gsap !== "undefined") {

            gsap.fromTo(
                pinBoxes[enteredCode.length - 1],
                {
                    scale: 0.8
                },
                {
                    scale: 1,
                    duration: 0.25,
                    ease: "back.out(2)"
                }
            );

        }

    }


    // ==================================
    // CLEAR ALL NUMBERS
    // ==================================

    function clearCode() {

        if (isProcessing || wrongPopup.classList.contains("show")) {
            return;
        }

        enteredCode = "";

        updateDisplay();

    }


    // ==================================
    // DELETE LAST NUMBER
    // ==================================

    function deleteNumber() {

        if (isProcessing || wrongPopup.classList.contains("show")) {
            return;
        }

        enteredCode = enteredCode.slice(0, -1);

        updateDisplay();

    }


    // ==================================
    // SHOW WRONG CODE POPUP
    // ==================================

    function showWrongPopup() {

        wrongPopup.classList.add("show");

        if (typeof gsap !== "undefined") {

            gsap.fromTo(
                popupCard,
                {
                    scale: 0.7,
                    opacity: 0,
                    y: 30
                },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: "back.out(1.7)"
                }
            );

        } else {

            popupCard.style.transform = "scale(1)";
            popupCard.style.opacity = "1";

        }

    }


    // ==================================
    // CLOSE POPUP
    // ==================================

    function closeWrongPopup() {

        if (!wrongPopup.classList.contains("show")) {
            return;
        }

        if (typeof gsap !== "undefined") {

            gsap.to(popupCard, {
                scale: 0.7,
                opacity: 0,
                y: 20,
                duration: 0.25,
                ease: "power2.in",
                onComplete: resetLogin
            });

        } else {

            resetLogin();

        }

    }


    // ==================================
    // RESET LOGIN
    // ==================================

    function resetLogin() {

        wrongPopup.classList.remove("show");

        enteredCode = "";

        popupCard.style.transform = "";
        popupCard.style.opacity = "";

        updateDisplay();

    }


    // ==================================
    // CHECK SECRET CODE
    // ==================================

    function checkCode() {

        if (isProcessing || wrongPopup.classList.contains("show")) {
            return;
        }

        // Check whether all digits have been entered
        if (enteredCode.length !== 6) {

            showWrongPopup();

            return;

        }

        // Correct PIN
        if (enteredCode === SECRET_CODE) {

            isProcessing = true;

            unlockButton.innerHTML = "Access Granted! 💚";

            if (typeof gsap !== "undefined") {

                gsap.to(".login-card", {
                    scale: 1.04,
                    duration: 0.3,
                    ease: "back.out(2)"
                });

                gsap.to(".login-card", {
                    opacity: 0,
                    y: -30,
                    duration: 0.7,
                    delay: 0.5,
                    ease: "power2.in",
                    onComplete: function () {

                        window.location.href = "../main/main.html";

                    }
                });

            } else {

                window.location.href = "../main/main.html";

            }

        }

        // Incorrect PIN
        else {

            showWrongPopup();

        }

    }


    // ==================================
    // NUMBER BUTTON EVENTS
    // ==================================

    numberButtons.forEach(button => {

        button.addEventListener("click", function () {

            addNumber(this.dataset.number);

        });

    });


    // ==================================
    // CLEAR BUTTON
    // ==================================

    clearButton.addEventListener("click", clearCode);


    // ==================================
    // DELETE BUTTON
    // ==================================

    deleteButton.addEventListener("click", deleteNumber);


    // ==================================
    // UNLOCK BUTTON
    // ==================================

    unlockButton.addEventListener("click", checkCode);


    // ==================================
    // TRY AGAIN BUTTON
    // ==================================

    tryAgainButton.addEventListener("click", closeWrongPopup);


    // ==================================
    // KEYBOARD SUPPORT
    // ==================================

    document.addEventListener("keydown", function (event) {

        // When popup is visible
        if (wrongPopup.classList.contains("show")) {

            if (event.key === "Escape" || event.key === "Enter") {

                closeWrongPopup();

            }

            return;

        }

        // Number keys
        if (/^[0-9]$/.test(event.key)) {

            addNumber(event.key);

        }

        // Backspace
        else if (event.key === "Backspace") {

            deleteNumber();

        }

        // Escape
        else if (event.key === "Escape") {

            clearCode();

        }

        // Enter
        else if (event.key === "Enter") {

            checkCode();

        }

    });


    // ==================================
    // INITIAL DISPLAY
    // ==================================

    updateDisplay();


    // ==================================
    // INTRO ANIMATION
    // ==================================

    if (typeof gsap !== "undefined") {

        gsap.from(".login-card", {
            opacity: 0,
            y: 40,
            scale: 0.9,
            duration: 1,
            ease: "back.out(1.5)"
        });

    }

});
