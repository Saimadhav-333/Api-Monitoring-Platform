package com.example.Collector.controller;

import com.example.Collector.model.Alert;
import com.example.Collector.service.AlertService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/alerts")
public class AlertController {

    private final AlertService alertService;

    public AlertController(AlertService alertService) {
        this.alertService = alertService;
    }

    // 1️⃣ Get all alerts
    @GetMapping
    public ResponseEntity<List<Alert>> getAllAlerts() {
        return ResponseEntity.ok(alertService.getAllAlerts());
    }

    // 2️⃣ Filter by serviceName
    @GetMapping("/{serviceName}")
    public ResponseEntity<List<Alert>> getAlertsByService(
            @PathVariable String serviceName
    ) {
        return ResponseEntity.ok(alertService.getAlertsByService(serviceName));
    }

    // 3️⃣ Filter by serviceName and endpoint
    @GetMapping("/{serviceName}/{endpoint}")
    public ResponseEntity<List<Alert>> getAlertsByServiceAndEndpoint(
            @PathVariable String serviceName,
            @PathVariable String endpoint
    ) {
        return ResponseEntity.ok(
                alertService.getAlertsByServiceAndEndpoint(serviceName, endpoint)
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<Alert>> searchAlerts(
            @RequestParam(required = false) String serviceName,
            @RequestParam(required = false) String endpoint
    ) {
        if (serviceName != null && endpoint != null) {
            return ResponseEntity.ok(
                    alertService.getAlertsByServiceAndEndpoint(serviceName, endpoint)
            );
        }
        if (serviceName != null) {
            return ResponseEntity.ok(alertService.getAlertsByService(serviceName));
        }
        return ResponseEntity.ok(alertService.getAllAlerts());
    }

}
