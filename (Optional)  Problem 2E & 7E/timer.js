"use strict";
class DurationTimer {
    constructor(elementId) {
        this.startTime = Date.now(); // kind of like self in Python
        // find duration-timer
        this.timerElement = document.getElementById(elementId);
        if (!this.timerElement) {
            console.error(`Error: Element with ID "${elementId}" not found.`);
            return;
        }
        this.intervalId = window.setInterval(() => {
            this.updateDisplay();
        }, 1000); // 1000ms = 1s, display update in every second
        // First display
        this.updateDisplay();
    }
    updateDisplay() {
        if (!this.timerElement)
            return;
        // calculate elapsed time
        const elapsedMilliseconds = Date.now() - this.startTime;
        const elapsedSeconds = Math.floor(elapsedMilliseconds / 1000);
        // convert to HH:MM:SS format
        const hours = Math.floor(elapsedSeconds / 3600);
        const minutes = Math.floor((elapsedSeconds % 3600) / 60);
        const seconds = elapsedSeconds % 60;
        // format display (pad with zeros)
        const timeString = this.formatTime(hours, minutes, seconds);
        // update webpage content
        this.timerElement.textContent = `Duration: ${timeString}`;
    }
    formatTime(hours, minutes, seconds) {
        const pad = (num) => num.toString().padStart(2, '0');
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }
    // If the page is unloaded, stop the timer
    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    }
}
window.addEventListener('load', () => {
    // Create a timer instance, bound to the element with ID "duration-timer"
    const timer = new DurationTimer('duration-timer');
    window.addEventListener('beforeunload', () => {
        timer.stop();
    });
});
