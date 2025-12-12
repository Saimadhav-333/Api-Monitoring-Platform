package com.example.Collector.service;

import com.example.Collector.model.Alert;
import com.example.Collector.repository.metadata.AlertRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {

    private final AlertRepository alertRepository;

    public AlertService(AlertRepository alertRepository) {
        this.alertRepository = alertRepository;
    }

    public List<Alert> getAllAlerts() {
        return alertRepository.findAll();
    }

    public List<Alert> getAlertsByService(String serviceName) {
        return alertRepository.findByServiceName(serviceName);
    }

    public List<Alert> getAlertsByServiceAndEndpoint(String serviceName, String endpoint) {
        return alertRepository.findByServiceNameAndEndpoint(serviceName, endpoint);
    }
}
