package com.example.Collector.service;

import com.example.Collector.model.Alert;
import com.example.Collector.model.ApiLog;
import com.example.Collector.repository.metadata.AlertRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class AlertService {

    private final AlertRepository alertRepository;

    @Value("${monitoring.alert.latencyMsThreshold:500}")
    private long latencyThreshold;

    public AlertService(AlertRepository alertRepository) {
        this.alertRepository = alertRepository;
    }

    public void evaluateAndCreateAlert(ApiLog log) {

        if (log.getStatusCode() != null && log.getStatusCode() >= 500) {
            createOrUpdateAlert(
                    log,
                    "error",
                    "Server error status: " + log.getStatusCode()
            );
        }

        if (log.getLatencyMs() != null && log.getLatencyMs() > latencyThreshold) {
            createOrUpdateAlert(
                    log,
                    "slow",
                    "Latency exceeded " + latencyThreshold + "ms: " + log.getLatencyMs()
            );
        }
    }

    private void createOrUpdateAlert(ApiLog log, String type, String message) {

        Alert alert = alertRepository
                .findByServiceNameAndEndpointAndType(
                        log.getServiceName(),
                        log.getEndpoint(),
                        type
                )
                .orElse(
                        Alert.builder()
                                .serviceName(log.getServiceName())
                                .endpoint(log.getEndpoint())
                                .type(type)
                                .occurrences(0)
                                .firstSeen(Instant.now())
                                .acknowledged(false)
                                .build()
                );

        alert.setLastSeen(Instant.now());
        alert.setOccurrences(alert.getOccurrences() + 1);
        alert.setMessage(message);

        alertRepository.save(alert);
    }

    public List<Alert> getAllAlerts() {
        return alertRepository.findAll();
    }

    public void acknowledgeAlert(String id) {
        alertRepository.findById(id).ifPresent(alert -> {
            alert.setAcknowledged(true);
            alertRepository.save(alert);
        });
    }
}
