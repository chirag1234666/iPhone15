function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    // Format to HH:mm, pad with zero if needed
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const timeString = `${hours}:${minutes}`;
    const timeElem = document.querySelector('.time');
    if (timeElem) {
        timeElem.textContent = timeString;
    }
}

updateClock(); // Initial call
setInterval(updateClock, 1000);

// Battery Percentage
function updateBattery(battery) {
    const percentElem = document.getElementById('batteryPercent');
    const batteryIcon = document.querySelector('.battery');
    
    if (percentElem && batteryIcon) {
        const percent = Math.round(battery.level * 100);
        percentElem.textContent = percent + '%';
        
        // Update visual battery bar
        batteryIcon.style.setProperty('--battery-level', percent + '%');
        
        // Change battery color based on level
        if (percent <= 20) {
            batteryIcon.style.setProperty('--battery-color', '#ff4444');
        } else if (percent <= 50) {
            batteryIcon.style.setProperty('--battery-color', '#ffaa00');
        } else {
            batteryIcon.style.setProperty('--battery-color', '#ffffff');
        }
    }
}

if (navigator.getBattery) {
    navigator.getBattery().then(function(battery) {
        updateBattery(battery);
        battery.addEventListener('levelchange', function() {
            updateBattery(battery);
        });
        battery.addEventListener('chargingchange', function() {
            updateBattery(battery);
        });
    });
} else {
    // Fallback: show 100% if Battery API not supported
    const percentElem = document.getElementById('batteryPercent');
    const batteryIcon = document.querySelector('.battery');
    if (percentElem && batteryIcon) {
        percentElem.textContent = '100%';
        batteryIcon.style.setProperty('--battery-level', '100%');
        batteryIcon.style.setProperty('--battery-color', '#ffffff');
    }
}