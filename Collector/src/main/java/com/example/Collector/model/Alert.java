package com.example.Collector.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "alerts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Alert {

    @Id
    private String id;

    private String serviceName;
    private String endpoint;

    /**
     * Alert type:
     * - slow
     * - error
     */
    private String type;

    /**
     * Human readable message
     */
    private String message;

    /**
     * First time this alert occurred
     */
    private Instant firstSeen;

    /**
     * Last time this alert occurred
     */
    private Instant lastSeen;

    /**
     * Number of times this alert happened
     */
    private int occurrences;

    /**
     * Whether alert is acknowledged by user
     */
    @Builder.Default
    private boolean acknowledged = false;
}
