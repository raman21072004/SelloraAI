import Redis from "ioredis";

const redis = new Redis(
    process.env.REDIS_URL || "redis://127.0.0.1:6379", {
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false,
        retryStrategy(times) {
            return Math.min(times * 1000, 10000);
        }
    }
);


redis.on("connect", () => {
    console.log("Redis connected");
});


redis.on("error", (error) => {
    // Suppress unhandled crash on connection error
});




export default redis;