// Test function to check if modal works
function testCameraModal() {
    console.log('Testing camera modal...');
    const modal = document.getElementById('cameraModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.style.backgroundColor = 'red';
        console.log('Modal should be visible now');
        setTimeout(() => {
            modal.style.display = 'none';
            modal.style.backgroundColor = '#000';
        }, 3000);
    } else {
        console.error('Modal not found!');
    }
}

// Add test on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, testing modal...');
    setTimeout(testCameraModal, 1000);
});

let stream = null;
let facingMode = 'user'; // 'user' for front camera, 'environment' for back camera

// Add click event to camera app
document.addEventListener('DOMContentLoaded', function() {
    // Try multiple selectors to find the camera app
    const cameraApp = document.querySelector('.app[style*="camera"]') || 
                     document.querySelector('.app[style*="AB47BC"]') ||
                     document.querySelector('.app:has(img[alt="Camera"])') ||
                     document.querySelector('.app:nth-child(5)');
    
    if (cameraApp) {
        console.log('Camera app found, adding click listener');
        cameraApp.addEventListener('click', openCamera);
        cameraApp.style.cursor = 'pointer';
    } else {
        console.error('Camera app not found');
        // Fallback: add click to all apps and check for camera
        document.querySelectorAll('.app').forEach(app => {
            app.addEventListener('click', function() {
                const appName = this.querySelector('.app-name');
                if (appName && appName.textContent.toLowerCase().includes('camera')) {
                    openCamera();
                }
            });
        });
    }
});

function openCamera() {
    console.log('Opening camera...');
    
    // Hide home screen and show camera screen
    const homeScreen = document.querySelector('.home-screen');
    const cameraScreen = document.getElementById('cameraScreenPhone');
    
    if (homeScreen && cameraScreen) {
        homeScreen.style.display = 'none';
        cameraScreen.style.display = 'block';
        
        console.log('Camera screen displayed');
        
        // Update camera time
        updateCameraTime();
        
        // Start camera
        startCamera();
    } else {
        console.error('Home screen or camera screen not found');
    }
}

function closeCamera() {
    console.log('Closing camera...');
    
    // Show home screen and hide camera screen
    const homeScreen = document.querySelector('.home-screen');
    const cameraScreen = document.getElementById('cameraScreenPhone');
    
    if (homeScreen && cameraScreen) {
        homeScreen.style.display = 'flex';
        cameraScreen.style.display = 'none';
    }
    
    // Stop camera stream
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
}

function startCamera() {
    const video = document.getElementById('cameraVideoPhone');
    if (!video) {
        console.error('Camera video element not found');
        return;
    }
    
    console.log('Starting camera...');
    
    // Request camera access
    navigator.mediaDevices.getUserMedia({
        video: {
            facingMode: facingMode,
            width: { ideal: 1920 },
            height: { ideal: 1080 }
        },
        audio: false
    })
    .then(function(mediaStream) {
        console.log('Camera access granted');
        stream = mediaStream;
        video.srcObject = mediaStream;
        video.play();
    })
    .catch(function(error) {
        console.error('Camera access denied:', error);
        // Show fallback image or message
        video.style.background = '#333';
        video.innerHTML = '<div style="color: white; text-align: center; padding-top: 50%; font-size: 16px;">Camera access denied<br><br>Please allow camera permissions</div>';
    });
}

function switchCamera() {
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    
    // Stop current stream
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    
    // Start new stream with different camera
    startCamera();
}

function capturePhoto() {
    const video = document.getElementById('cameraVideoPhone');
    if (!video || !video.srcObject) {
        console.error('No video stream available');
        return;
    }
    
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert to blob and download
    canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'iphone-photo-' + new Date().getTime() + '.jpg';
        a.click();
        URL.revokeObjectURL(url);
    }, 'image/jpeg', 0.9);
    
    // Visual feedback
    const captureBtn = document.querySelector('.capture-btn-phone');
    if (captureBtn) {
        captureBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            captureBtn.style.transform = 'scale(1)';
        }, 100);
    }
}

function updateCameraTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const timeString = `${hours}:${minutes}`;
    
    const cameraTime = document.querySelector('.camera-time-phone');
    if (cameraTime) {
        cameraTime.textContent = timeString;
    }
}

// Update camera time every second when camera is open
setInterval(() => {
    const cameraScreen = document.getElementById('cameraScreenPhone');
    if (cameraScreen && cameraScreen.style.display === 'block') {
        updateCameraTime();
    }
}, 1000);

// Close camera on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCamera();
    }
}); 