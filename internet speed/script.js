// 1. 3D tilt effect with mouse movement (as before)
window.onmousemove = window.ontouchmove = (e) => {
    if (e.touches) {
        e.clientX = e.touches[0].clientX;
        e.clientY = e.touches[0].clientY;
    }
    gsap.to('#c, #s', {
        duration: 0.5,
        ease: "power2.out",
        rotationY: -20 + (e.clientX / window.innerWidth) * 40,
        rotationX: 10 - (e.clientY / window.innerHeight) * 20
    });
};

//2. Real internet speed test mechanism
const startBtn = document.getElementById('start-btn');
const speedDisplay = document.getElementById('speed');
const needle = document.getElementById('needle');

// Link to a large image for testing (obtained from Cloudflare CDN, best for speed testing)
const imageAddr = "https://upload.wikimedia.org/wikipedia/commons/3/3d/LARGE_elevation.jpg" + "?n=" + Math.random();
const downloadSize = 4984252; // Image size in bytes (approximately 4.75 MB)

startBtn.addEventListener('click', () => {
    startBtn.innerText = "Testing...";
    startBtn.disabled = true;
    speedDisplay.innerText = "0";
    
    // Animation of the switch's fork shaking (to indicate the start of the test)
    gsap.to(needle, { rotation: -110, duration: 0.1, repeat: 5, yoyo: true });

    let startTime = new Date().getTime();
    let download = new Image();

    download.onload = function () {
        let endTime = new Date().getTime();
        let duration = (endTime - startTime) / 1000; // seconds

        if (duration === 0) duration = 0.1; // Prevent division by zero

        let bitsLoaded = downloadSize * 8;
        let speedBps = bitsLoaded / duration;
        let speedKbps = speedBps / 1024;
        let speedMbps = (speedKbps / 1024).toFixed(1); // Final Mbps speed

        // Live speed text update
        speedDisplay.innerText = speedMbps;
        startBtn.innerText = "Start Speed Test";
        startBtn.disabled = false;

        // Calculate the needle's angle based on speed (maximum 100 Mbps)
        // Default zero position -120 degrees, maximum position 120 degrees
        let targetRotation = -120 + (Math.min(speedMbps, 100) / 100) * 240;

        // The needle will smoothly move to the speed position
        gsap.to(needle, {
            rotation: targetRotation,
            duration: 1.5,
            ease: "power4.out"
        });
    };

    download.onerror = function () {
        speedDisplay.innerText = "ERR";
        startBtn.innerText = "Try Again";
        startBtn.disabled = false;
    };

    // Start the download process
    download.src = imageAddr;
});