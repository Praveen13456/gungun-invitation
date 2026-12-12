
const curtainScreen = document.getElementById("curtainScreen");

const openButton = document.getElementById("openInvitation");

const invitation = document.getElementById("invitation");

const dateSection = document.getElementById("dateSection");

const bgMusic = document.getElementById("bgMusic");

let invitationOpened = false;


// Open invitation
openButton.addEventListener("click", async function () {

    if (invitationOpened) return;

    invitationOpened = true;

    openButton.disabled = true;

    // Start music from the visitor's click.
    // Keep it silent until the date is revealed.
    bgMusic.volume = 0;

    const musicPromise = bgMusic.play();

    // Start curtain opening animation
    curtainScreen.classList.add("open");

    // Reveal the invitation after the curtains begin opening
    setTimeout(function () {

        invitation.classList.add("visible");

        // Reveal date after the invitation appears
        setTimeout(function () {

            dateSection.classList.add("show");

            // Fade music in after date reveal
            if (musicPromise) {
                musicPromise.then(function () {

                    let volume = 0;

                    const fadeInterval = setInterval(function () {

                        volume += 0.025;

                        if (volume >= 0.45) {
                            volume = 0.45;
                            clearInterval(fadeInterval);
                        }

                        bgMusic.volume = volume;

                    }, 150);

                }).catch(function () {

                    // If music fails, the invitation still works.
                    console.log(
                        "Music could not play. Check music.mp3."
                    );

                });
            }

        }, 500);

    }, 1300);


    // Completely remove curtain after animation
    setTimeout(function () {

        curtainScreen.style.display = "none";

    }, 2700);

});
