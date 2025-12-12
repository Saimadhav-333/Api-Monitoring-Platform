package com.example.Collector.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "api_logs")
public class ApiLog {
    @Id
    private String id;

    private String serviceName;
    private String endpoint;
    private String method;
    private Integer requestSizeBytes;
    private Integer responseSizeBytes;
    private Integer statusCode;
    private Instant timestamp;
    private Long latencyMs;
    private String traceId;
    private Map<String, Object> extra;
}

