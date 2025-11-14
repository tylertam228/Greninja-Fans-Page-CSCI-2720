class DurationTimer {
    private startTime: number;
    private timerElement: HTMLElement | null;
    private intervalId: number;

    constructor(elementId: string) {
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

    private updateDisplay(): void {
        if (!this.timerElement) return;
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

    private formatTime(hours: number, minutes: number, seconds: number): string {
        const pad = (num: number): string => num.toString().padStart(2, '0');
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }

    // If the page is unloaded, stop the timer
    public stop(): void {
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
