package com.example.Collector.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApiLogDto {

    @NotBlank
    private String serviceName;

    @NotBlank
    private String endpoint;

    @NotBlank
    private String method;

    private Integer requestSizeBytes;
    private Integer responseSizeBytes;

    @NotNull
    private Integer statusCode;

    @NotNull
    private Instant timestamp;

    @NotNull
    private Long latencyMs;

    private String traceId;

    private Map<String, Object> extra;
}
