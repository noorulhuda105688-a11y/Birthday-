
/* =====================================
   HAPPY BIRTHDAY MY LOVE ❤️
   COMPLETE JAVASCRIPT
===================================== */


/* =====================================
   1. PHOTO SLIDESHOW LIST
===================================== */

const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
    "images/photo7.jpg",
    "images/photo8.jpg",
    "images/photo9.jpg",
    "images/photo10.jpg",
    "images/photo11.jpg",
    "images/photo12.jpg",
    "images/photo13.jpg",
    "images/photo14.jpg",
    "images/photo15.jpg",
    "images/photo16.jpg",
    "images/photo17.jpg",
    "images/photo18.jpg",
    "images/photo19.jpg",
    "images/photo20.jpg"
];


/* =====================================
   2. PAGE 1 TO PAGE 2
   WELCOME TO GALLERY
===================================== */

function showGallery() {

    const welcome =
        document.getElementById("welcome");

    const gallery =
        document.getElementById("gallery");

    welcome.classList.remove("active");

    gallery.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   3. PAGE 2 TO PAGE 3
   GALLERY TO LOVE LETTER
===================================== */

function openLetter() {

    const gallery =
        document.getElementById("gallery");

    const letter =
        document.getElementById("letter");

    gallery.classList.remove("active");

    letter.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startSlideshow();

}


/* =====================================
   4. LETTER BACKGROUND SLIDESHOW
===================================== */

let currentPhoto = 0;

let slideshowStarted = false;

let slideshowTimer = null;

function startSlideshow() {

    if (slideshowStarted) {
        return;
    }

    const slideshow =
        document.getElementById("slideshow");

    if (!slideshow) {
        return;
    }

    slideshowStarted = true;

    function changePhoto() {

        const imagePath =
            photos[currentPhoto];

        const image = new Image();

        image.onload = function () {

            slideshow.style.backgroundImage =
                `url("${imagePath}")`;

        };

        image.onerror = function () {

            console.error(
                "Photo not found:",
                imagePath
            );

        };

        image.src = imagePath;

        currentPhoto =
            (currentPhoto + 1) % photos.length;

    }

    changePhoto();

    slideshowTimer = setInterval(
        changePhoto,
        3000
    );

}


/* =====================================
   5. FLOATING HEARTS
===================================== */

function createHeart() {

    const container =
        document.getElementById("hearts");

    if (!container) {
        return;
    }

    const heart =
        document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    container.appendChild(heart);

    setTimeout(function () {

        heart.remove();

    }, 7000);

}


/* =====================================
   6. START FLOATING HEARTS
===================================== */

setInterval(createHeart, 500);


/* =====================================
   7. PAUSE OTHER VIDEOS
   WHEN ONE VIDEO PLAYS
===================================== */

document.addEventListener(
    "play",
    function(event) {

        if (event.target.tagName === "VIDEO") {

            document.querySelectorAll("video").forEach(
                function(video) {

                    if (video !== event.target) {
                        video.pause();
                    }

                }
            );

        }

    },
    true
);


/* =====================================
   8. CHECK MISSING PHOTOS
===================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        document.querySelectorAll(".photo img").forEach(
            function(img) {

                img.onerror = function() {

                    console.error(
                        "Photo not found:",
                        img.src
                    );

                };

            }
        );


        /* CHECK VIDEOS */

        document.querySelectorAll("video").forEach(
            function(video) {

                video.onerror = function() {

                    console.error(
                        "Video not found:",
                        video.currentSrc
                    );

                };

            }
        );

        console.log(
            "Birthday Website Ready ❤️"
        );

    }
);


/* =====================================
   END OF JAVASCRIPT
===================================== */
