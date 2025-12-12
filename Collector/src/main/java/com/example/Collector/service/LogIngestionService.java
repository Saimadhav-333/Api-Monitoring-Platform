package com.example.Collector.service;



import com.example.Collector.dto.ApiLogDto;
import com.example.Collector.model.Alert;
import com.example.Collector.model.ApiLog;
import com.example.Collector.repository.logs.ApiLogRepository;
import com.example.Collector.repository.metadata.AlertRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class LogIngestionService {

    private final ApiLogRepository logRepository;
    private final AlertRepository alertRepository;

    private final long latencyThresholdMs;

    public LogIngestionService(ApiLogRepository logRepository,
                               AlertRepository alertRepository,
                               @Value("${monitoring.alert.latencyMsThreshold:500}") long latencyThresholdMs) {
        this.logRepository = logRepository;
        this.alertRepository = alertRepository;
        this.latencyThresholdMs = latencyThresholdMs;
    }

    public List<ApiLog> getAllLogs() {
        return logRepository.findAll();
    }


    public ApiLog ingestSingle(ApiLogDto dto) {
        ApiLog log = ApiLog.builder()
                .serviceName(dto.getServiceName())
                .endpoint(dto.getEndpoint())
                .method(dto.getMethod())
                .requestSizeBytes(dto.getRequestSizeBytes())
                .responseSizeBytes(dto.getResponseSizeBytes())
                .statusCode(dto.getStatusCode())
                .timestamp(dto.getTimestamp())
                .latencyMs(dto.getLatencyMs())
                .traceId(dto.getTraceId())
                .extra(dto.getExtra())
                .build();

        ApiLog saved = logRepository.save(log);
        checkAndCreateAlert(saved);
        return saved;
    }

    public List<ApiLog> ingestBatch(List<ApiLogDto> dtos) {
        List<ApiLog> logs = dtos.stream().map(dto ->
                ApiLog.builder()
                        .serviceName(dto.getServiceName())
                        .endpoint(dto.getEndpoint())
                        .method(dto.getMethod())
                        .requestSizeBytes(dto.getRequestSizeBytes())
                        .responseSizeBytes(dto.getResponseSizeBytes())
                        .statusCode(dto.getStatusCode())
                        .timestamp(dto.getTimestamp())
                        .latencyMs(dto.getLatencyMs())
                        .traceId(dto.getTraceId())
                        .extra(dto.getExtra())
                        .build()
        ).toList();

        List<ApiLog> saved = logRepository.saveAll(logs);
        saved.forEach(this::checkAndCreateAlert);
        return saved;
    }

    /**
     * Simple alert generation rules:
     * - latency > threshold => "slow"
     * - statusCode >= 500 => "error"
     *
     * For each incident we either create or update an Alert doc in metadata DB.
     */
    @Transactional
    protected void checkAndCreateAlert(ApiLog log) {

        String type = null;
        String message = null;

        if (log.getLatencyMs() != null && log.getLatencyMs() > latencyThresholdMs) {
            type = "slow";
            message = "Latency exceeded " + latencyThresholdMs + "ms: " + log.getLatencyMs();
        } else if (log.getStatusCode() != null && log.getStatusCode() >= 500) {
            type = "error";
            message = "Server error status: " + log.getStatusCode();
        }

        if (type == null) return;

        // FIRST try to find existing alert
        Alert alert = alertRepository
                .findByServiceNameAndEndpointAndType(log.getServiceName(), log.getEndpoint(), type)
                .orElse(null);

        // IF NOT FOUND, CREATE NEW ALERT
        if (alert == null) {
            alert = Alert.builder()
                    .serviceName(log.getServiceName())
                    .endpoint(log.getEndpoint())
                    .type(type)
                    .firstSeen(Instant.now())
                    .occurrences(0)
                    .build();
        }

        // UPDATE ALERT DETAILS
        alert.setLastSeen(Instant.now());
        alert.setOccurrences(alert.getOccurrences() + 1);
        alert.setMessage(message);

        // SAVE IN METADATA DB
        alertRepository.save(alert);
    }

}

