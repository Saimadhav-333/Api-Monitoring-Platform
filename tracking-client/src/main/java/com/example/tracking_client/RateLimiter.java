package com.example.tracking_client;


public class RateLimiter {
    private final int limitPerSecond;
    private long lastTimestamp = System.currentTimeMillis();
    private int count = 0;

    public RateLimiter(int limitPerSecond) {
        this.limitPerSecond = limitPerSecond;
    }

    public synchronized boolean isRateLimitExceeded() {
        long now = System.currentTimeMillis();

        if (now - lastTimestamp >= 1000) {
            lastTimestamp = now;
            count = 0;
        }

        count++;
        return count > limitPerSecond;
    }
}

