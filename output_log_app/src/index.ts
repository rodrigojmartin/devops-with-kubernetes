import { v4 as uuidv4 } from 'uuid';

class RandomStringApp {
    private randomString: string;
    private intervalId: NodeJS.Timeout | null = null;

    constructor() {
        // Generate a random string on startup
        this.randomString = uuidv4();
        console.log('Application started. Generated random string:', this.randomString);
    }

    /**
     * Starts the periodic output of the random string with timestamp
     */
    public start(): void {
        // Output immediately on start
        this.outputWithTimestamp();

        // Set up interval to output every 5 seconds
        this.intervalId = setInterval(() => {
            this.outputWithTimestamp();
        }, 5000);

        console.log('Started outputting random string every 5 seconds...');
    }

    /**
     * Stops the periodic output
     */
    public stop(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
            console.log('Stopped outputting random string.');
        }
    }

    /**
     * Outputs the random string with an ISO timestamp
     */
    private outputWithTimestamp(): void {
        const timestamp = new Date().toISOString();
        console.log(`${timestamp}: ${this.randomString}`);
    }

    /**
     * Gets the current random string
     */
    public getRandomString(): string {
        return this.randomString;
    }
}

// Create and start the application
const app = new RandomStringApp();
app.start();

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\nReceived SIGINT. Shutting down gracefully...');
    app.stop();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\nReceived SIGTERM. Shutting down gracefully...');
    app.stop();
    process.exit(0);
});

export default RandomStringApp;
