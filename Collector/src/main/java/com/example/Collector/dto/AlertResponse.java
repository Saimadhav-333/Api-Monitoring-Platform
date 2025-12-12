package com.example.Collector.dto;

import lombok.Data;

import java.time.Instant;

@Data
public class AlertResponse {
    private String id;
    private String serviceName;
    private String endpoint;
    private String type;
    private String message;
    private Instant firstSeen;
    private Instant lastSeen;
    private int occurrences;
}
