package com.example.tracking_client.models;


import lombok.*;

import java.time.Instant;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ApiLogDto {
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

