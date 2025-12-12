package com.example.Collector.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "alerts")
public class Alert {
    @Id
    private String id;

    private String serviceName;
    private String endpoint;
    private String type;         // slow, error, rate-limit
    private String message;
    private Instant firstSeen;
    private Instant lastSeen;
    private int occurrences;

    private Map<String, Object> metadata;
}
