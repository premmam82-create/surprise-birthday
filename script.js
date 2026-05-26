// Mengambil wrapper nama
const nameWrapper = document.getElementById("nameWrapper");

// Mengambil area putih utama dari HTML
const heroCard = document.getElementById("heroCard");

// Mengambil layer tempat foto-foto kecil muncul
const photoTrail = document.getElementById("photoTrail");

// Mengambil tombol buka pesan
const openMessageBtn = document.getElementById("openMessageBtn");

// Mengambil section pesan yang akan dituju
const messageSection = document.getElementById("message");

// Mengambil wrapper foto di section pesan
const birthdayPhotoWrapper = document.getElementById("birthdayPhotoWrapper");

// Mengambil layer balon di message section
const balloonLayer = document.getElementById("balloonLayer");

/*
  Daftar gambar balon.
  Pastikan nama file sesuai dengan folder assets/images/.
*/
const balloonImages = [
    "assets/images/balon11.png",
    "assets/images/balon12.png"
];

// Penanda agar balon hanya muncul sekali
let hasLaunchedBalloons = false;

/*
  Fungsi untuk membuat satu balon.
  Balon dibuat menyebar dari kiri sampai kanan layar.
*/
function createBalloon(leftPercent) {
    const balloon = document.createElement("img");

    const randomImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
    balloon.src = randomImage;

    balloon.onerror = () => {
        console.log("Gambar balon gagal dimuat:", balloon.src);
        balloon.remove();
    };

    balloon.className = "balloon";
    balloon.alt = "";
    balloon.draggable = false;

    // Ukuran balon random
    const randomWidth = Math.floor(Math.random() * 300) + 350;
    balloon.style.width = `${randomWidth}px`;

    // Posisi horizontal tersebar, bukan numpuk di kiri
    balloon.style.left = `calc(${leftPercent}% - ${randomWidth / 2}px)`;

    // Posisi awal bawah random agar tidak sebaris
    const randomStartBottom = Math.floor(Math.random() * 260) - 360;
    balloon.style.setProperty("--start-bottom", `${randomStartBottom}px`);

    // Durasi naik balon
    const randomDuration = (Math.random() * 1.2 + 1.8).toFixed(2);
    balloon.style.setProperty("--duration", `${randomDuration}s`);

    // Delay random agar tidak terlalu seragam
    const randomDelay = (Math.random() * 0.9).toFixed(2);
    balloon.style.setProperty("--delay", `${randomDelay}s`);

    // Gerakan menyamping random
    const randomDrift = `${Math.floor(Math.random() * 120) - 60}px`;
    balloon.style.setProperty("--drift", randomDrift);

    // Rotasi random
    const randomRotate = `${Math.floor(Math.random() * 18) - 9}deg`;
    balloon.style.setProperty("--rotate", randomRotate);

    balloonLayer.appendChild(balloon);

    balloon.addEventListener("animationend", () => {
        balloon.remove();
    });
}

/*
  Fungsi untuk meluncurkan banyak balon.
  Balon tersebar dari kiri sampai kanan layar.
*/
function launchBalloons() {
    if (hasLaunchedBalloons) return;

    hasLaunchedBalloons = true;

    const totalBalloons = 50;

    for (let i = 0; i < totalBalloons; i++) {
        const basePosition = (i / (totalBalloons - 1)) * 100;
        const randomOffset = Math.random() * 8 - 4;
        const finalPosition = basePosition + randomOffset;

        setTimeout(() => {
            createBalloon(finalPosition);
        }, i * 35);
    }
}

/*
  Daftar foto yang akan muncul saat cursor bergerak.
  Pastikan nama file ini sama dengan foto di folder assets/images/.
*/
const photos = [
    "assets/images/bunga1.png",
    "assets/images/bunga2.png",
    "assets/images/bunga3.png",
    "assets/images/bunga4.png",
    "assets/images/bunga5.png",
    "assets/images/bunga6.png"
];

// Index untuk memanggil foto secara bergantian
let photoIndex = 0;

// Variabel untuk memberi jeda kemunculan foto agar tidak terlalu berat
let lastPhotoTime = 0;


/*
  Fungsi untuk membuat satu foto kecil di posisi cursor.
  Foto dibuat lewat JavaScript, lalu otomatis dihapus setelah animasi selesai.
*/
function createTrailPhoto(x, y) {
    const img = document.createElement("img");

    img.src = photos[photoIndex];

    img.onerror = () => {
        img.remove();
    };

    img.className = "trail-photo";
    img.draggable = false;

    img.style.left = `${x}px`;
    img.style.top = `${y}px`;

    /*
      Ukuran foto dibuat random.
      Karena kamu pakai PNG 1:1, tinggi dibuat sama dengan lebar.
    */
    const randomWidth = Math.floor(Math.random() * 50) + 120;
    const randomHeight = randomWidth;

    img.style.width = `${randomWidth}px`;
    img.style.height = `${randomHeight}px`;

    /*
      Corner radius dibuat random antara 10px sampai 25px.
    */
    const randomRadius = Math.floor(Math.random() * 16) + 10;
    img.style.borderRadius = `${randomRadius}px`;

    /*
      Rotasi random agar foto terlihat natural dan bertumpuk.
    */
    const randomRotate = Math.random() * 24 - 12;
    img.style.rotate = `${randomRotate}deg`;

    /*
      Z-index random agar tumpukan foto terasa lebih dinamis.
    */
    const randomZIndex = Math.floor(Math.random() * 10) + 1;
    img.style.zIndex = randomZIndex;

    photoTrail.appendChild(img);

    photoIndex++;

    if (photoIndex >= photos.length) {
        photoIndex = 0;
    }

    setTimeout(() => {
        img.remove();
    }, 1600);
}


/*
  Fungsi untuk mengambil posisi cursor relatif terhadap hero-card.
*/
function getRelativePosition(clientX, clientY) {
    const cardPosition = heroCard.getBoundingClientRect();

    return {
        x: clientX - cardPosition.left,
        y: clientY - cardPosition.top
    };
}


/*
  Event saat mouse bergerak di area hero.
  Jika cursor berada di area nama, efek foto trail tidak muncul.
*/
heroCard.addEventListener("mousemove", (event) => {
    if (event.target.closest("#nameWrapper")) {
        return;
    }

    const now = Date.now();

    if (now - lastPhotoTime < 100) return;

    lastPhotoTime = now;

    const position = getRelativePosition(event.clientX, event.clientY);

    createTrailPhoto(position.x, position.y);
});


/*
  Fallback untuk layar sentuh.
*/
heroCard.addEventListener("touchmove", (event) => {
    const now = Date.now();

    if (now - lastPhotoTime < 130) return;

    lastPhotoTime = now;

    const touch = event.touches[0];
    const position = getRelativePosition(touch.clientX, touch.clientY);

    createTrailPhoto(position.x, position.y);
});

/*
  Saat tombol diklik:
  1. Scroll ke section pesan
  2. Balon muncul sekali setelah scroll mulai
*/
openMessageBtn.addEventListener("click", () => {
    messageSection.scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {
        launchBalloons();
    }, 350);
});


/*
  Animasi rise up untuk semua elemen yang punya class .rise-text.
*/
const riseTexts = document.querySelectorAll(".rise-text");

const riseObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        }
    });
}, {
    threshold: 0.25
});

riseTexts.forEach((text) => {
    riseObserver.observe(text);
});


/*
  Efek 3D tilt + spotlight pada foto message section.
  Saat kursor mendekati sisi tertentu, sisi foto tersebut terasa maju ke layar.
*/
let targetPhotoX = 0;
let targetPhotoY = 0;

let currentPhotoX = 0;
let currentPhotoY = 0;

let targetRotateX = 0;
let targetRotateY = 0;

let currentRotateX = 0;
let currentRotateY = 0;

let targetLift = 0;
let currentLift = 0;

let targetScale = 1;
let currentScale = 1;

let isPhotoInteractionActive = false;
let photoAnimationId = null;


/*
  Fungsi animasi agar gerakan foto dan cahaya tidak kaku.
*/
function animatePhotoInteraction() {
    currentPhotoX += (targetPhotoX - currentPhotoX) * 0.08;
    currentPhotoY += (targetPhotoY - currentPhotoY) * 0.08;

    currentRotateX += (targetRotateX - currentRotateX) * 0.08;
    currentRotateY += (targetRotateY - currentRotateY) * 0.08;

    currentLift += (targetLift - currentLift) * 0.08;
    currentScale += (targetScale - currentScale) * 0.08;

    birthdayPhotoWrapper.style.setProperty("--photo-x", `${currentPhotoX}px`);
    birthdayPhotoWrapper.style.setProperty("--photo-y", `${currentPhotoY}px`);

    birthdayPhotoWrapper.style.setProperty("--rotate-x", `${currentRotateX}deg`);
    birthdayPhotoWrapper.style.setProperty("--rotate-y", `${currentRotateY}deg`);
    birthdayPhotoWrapper.style.setProperty("--lift", `${currentLift}px`);
    birthdayPhotoWrapper.style.setProperty("--scale", currentScale);

    const isStillMoving =
        Math.abs(targetRotateX - currentRotateX) > 0.01 ||
        Math.abs(targetRotateY - currentRotateY) > 0.01 ||
        Math.abs(targetLift - currentLift) > 0.01 ||
        Math.abs(targetScale - currentScale) > 0.001 ||
        Math.abs(targetPhotoX - currentPhotoX) > 0.5 ||
        Math.abs(targetPhotoY - currentPhotoY) > 0.5;

    if (isPhotoInteractionActive || isStillMoving) {
        photoAnimationId = requestAnimationFrame(animatePhotoInteraction);
    } else {
        photoAnimationId = null;
    }
}


/*
  Menyalakan animasi foto jika belum berjalan.
*/
function startPhotoAnimation() {
    if (!photoAnimationId) {
        photoAnimationId = requestAnimationFrame(animatePhotoInteraction);
    }
}


/*
  Fungsi utama untuk menghitung posisi kursor dan arah kemiringan foto.
*/
function updatePhotoInteraction(clientX, clientY) {
    const photoPosition = birthdayPhotoWrapper.getBoundingClientRect();

    const photoX = clientX - photoPosition.left;
    const photoY = clientY - photoPosition.top;

    targetPhotoX = photoX;
    targetPhotoY = photoY;

    const relativeX = (photoX / photoPosition.width - 0.5) * 2;
    const relativeY = (photoY / photoPosition.height - 0.5) * 2;

    const maxTilt = 5;

    targetRotateX = relativeY * maxTilt;
    targetRotateY = -relativeX * maxTilt;

    targetLift = 8;
    targetScale = 1.015;

    if (!isPhotoInteractionActive && !photoAnimationId) {
        currentPhotoX = targetPhotoX;
        currentPhotoY = targetPhotoY;
    }

    isPhotoInteractionActive = true;
    birthdayPhotoWrapper.classList.add("is-lighting");

    startPhotoAnimation();
}


/*
  Saat kursor bergerak di atas foto message section.
*/
birthdayPhotoWrapper.addEventListener("mousemove", (event) => {
    updatePhotoInteraction(event.clientX, event.clientY);
});


/*
  Saat kursor keluar dari foto, posisi foto balik normal secara halus.
*/
birthdayPhotoWrapper.addEventListener("mouseleave", () => {
    isPhotoInteractionActive = false;

    birthdayPhotoWrapper.classList.remove("is-lighting");

    targetRotateX = 0;
    targetRotateY = 0;
    targetLift = 0;
    targetScale = 1;

    startPhotoAnimation();
});


/*
  Fallback untuk HP.
*/
birthdayPhotoWrapper.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];

    updatePhotoInteraction(touch.clientX, touch.clientY);
});


/*
  Saat sentuhan selesai, foto kembali normal.
*/
birthdayPhotoWrapper.addEventListener("touchend", () => {
    isPhotoInteractionActive = false;

    birthdayPhotoWrapper.classList.remove("is-lighting");

    targetRotateX = 0;
    targetRotateY = 0;
    targetLift = 0;
    targetScale = 1;

    startPhotoAnimation();
});

/*
  Infinite carousel galeri foto.
  Tombol panah akan memindahkan 1 foto setiap klik.
  Foto tengah aktif, foto samping gelap dan blur.
*/
const galleryCarousel = document.getElementById("galleryCarousel");
const galleryViewport = document.getElementById("galleryViewport");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

if (galleryCarousel && galleryViewport && galleryPrev && galleryNext) {
    const originalItems = Array.from(galleryCarousel.querySelectorAll(".gallery-item"));
    const originalCount = originalItems.length;

    if (originalCount > 0) {
        /*
          Clone foto ke kiri dan kanan supaya carousel terasa muter.
        */
        originalItems.forEach((item) => {
            const clone = item.cloneNode(true);
            clone.classList.add("is-clone");
            galleryCarousel.appendChild(clone);
        });

        originalItems.slice().reverse().forEach((item) => {
            const clone = item.cloneNode(true);
            clone.classList.add("is-clone");
            galleryCarousel.insertBefore(clone, galleryCarousel.firstChild);
        });

        let galleryItems = Array.from(galleryCarousel.querySelectorAll(".gallery-item"));

        /*
          Index dimulai dari grup foto asli yang ada di tengah.
          Karena di kiri ada clone sebanyak originalCount.
        */
        let currentIndex = originalCount;

        /*
          Mengambil jarak 1 foto, yaitu lebar item + gap.
        */
        function getItemStep() {
            const firstItem = galleryCarousel.querySelector(".gallery-item");
            const carouselStyle = window.getComputedStyle(galleryCarousel);
            const gap = parseFloat(carouselStyle.columnGap || carouselStyle.gap) || 0;

            return firstItem.offsetWidth + gap;
        }

        /*
          Menggeser track agar item currentIndex berada di tengah viewport.
        */
        function updateGalleryPosition(withTransition = true) {
            const item = galleryItems[currentIndex];

            if (!item) return;

            if (withTransition) {
                galleryCarousel.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
            } else {
                galleryCarousel.style.transition = "none";
            }

            const viewportCenter = galleryViewport.clientWidth / 2;
            const itemCenter = item.offsetLeft + item.offsetWidth / 2;

            const translateX = viewportCenter - itemCenter;

            galleryCarousel.style.transform = `translateX(${translateX}px)`;

            updateGalleryActive();
        }

        /*
          Mengatur foto aktif dan foto dekat aktif.
        */
        function updateGalleryActive() {
            galleryItems.forEach((item) => {
                item.classList.remove("is-active");
                item.classList.remove("is-near");
            });

            if (galleryItems[currentIndex]) {
                galleryItems[currentIndex].classList.add("is-active");
            }

            if (galleryItems[currentIndex - 1]) {
                galleryItems[currentIndex - 1].classList.add("is-near");
            }

            if (galleryItems[currentIndex + 1]) {
                galleryItems[currentIndex + 1].classList.add("is-near");
            }
        }

        /*
          Setelah animasi selesai, kalau sedang berada di clone,
          posisi dipindahkan diam-diam ke grup asli.
          Ini yang membuat efek infinite tanpa geter.
        */
        function fixLoopPosition() {
            if (currentIndex >= originalCount * 2) {
                currentIndex = originalCount;
                updateGalleryPosition(false);
            }

            if (currentIndex < originalCount) {
                currentIndex = originalCount * 2 - 1;
                updateGalleryPosition(false);
            }
        }

        /*
          Pindah ke foto berikutnya.
        */
        function goToNextGalleryItem() {
            currentIndex++;
            updateGalleryPosition(true);
        }

        /*
          Pindah ke foto sebelumnya.
        */
        function goToPrevGalleryItem() {
            currentIndex--;
            updateGalleryPosition(true);
        }

        /*
          Klik panah kanan = pindah 1 foto.
        */
        galleryNext.addEventListener("click", () => {
            goToNextGalleryItem();
        });

        /*
          Klik panah kiri = mundur 1 foto.
        */
        galleryPrev.addEventListener("click", () => {
            goToPrevGalleryItem();
        });

        /*
          Kontrol carousel menggunakan keyboard.
          ArrowRight = foto berikutnya.
          ArrowLeft = foto sebelumnya.
        */
        window.addEventListener("keydown", (event) => {
            const gallerySection = document.getElementById("gallery");

            if (!gallerySection) return;

            /*
              Cek apakah section gallery sedang terlihat di layar.
              Jadi tombol panah keyboard tidak aktif saat user masih di hero/message section.
            */
            const galleryPosition = gallerySection.getBoundingClientRect();

            const isGalleryVisible =
                galleryPosition.top < window.innerHeight &&
                galleryPosition.bottom > 0;

            if (!isGalleryVisible) return;

            if (event.key === "ArrowRight") {
                event.preventDefault();
                goToNextGalleryItem();
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                goToPrevGalleryItem();
            }
        });

        /*
          Setelah transisi selesai, cek apakah perlu lompat ke grup asli.
        */
        galleryCarousel.addEventListener("transitionend", () => {
            fixLoopPosition();
        });

        /*
          Drag/swipe carousel.
        */
        let isGalleryDragging = false;
        let dragStartX = 0;
        let dragEndX = 0;

        galleryCarousel.addEventListener("pointerdown", (event) => {
            isGalleryDragging = true;
            dragStartX = event.clientX;
            dragEndX = event.clientX;

            galleryCarousel.classList.add("is-dragging");
        });

        window.addEventListener("pointermove", (event) => {
            if (!isGalleryDragging) return;

            dragEndX = event.clientX;
        });

        window.addEventListener("pointerup", () => {
            if (!isGalleryDragging) return;

            isGalleryDragging = false;
            galleryCarousel.classList.remove("is-dragging");

            const dragDistance = dragEndX - dragStartX;

            if (dragDistance < -50) {
                goToNextGalleryItem();
            } else if (dragDistance > 50) {
                goToPrevGalleryItem();
            } else {
                updateGalleryPosition(true);
            }
        });

        /*
          Posisi awal carousel.
        */
        window.addEventListener("load", () => {
            updateGalleryPosition(false);
        });

        /*
          Saat ukuran layar berubah, posisi dihitung ulang.
        */
        window.addEventListener("resize", () => {
            updateGalleryPosition(false);
        });

        /*
          Delay kecil agar ukuran item sudah terbaca.
        */
        setTimeout(() => {
            updateGalleryPosition(false);
        }, 300);
    }
}