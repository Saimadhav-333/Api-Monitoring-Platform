package com.example.Collector.controller;

import com.example.Collector.model.Alert;
import com.example.Collector.service.AlertService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/alerts")
@CrossOrigin(origins = "http://localhost:5173")
public class AlertController {

    private final AlertService alertService;

    public AlertController(AlertService alertService) {
        this.alertService = alertService;
    }

    @GetMapping
    public List<Alert> getAlerts() {
        return alertService.getAllAlerts();
    }

    @PostMapping("/ack/{id}")
    public void acknowledge(@PathVariable String id) {
        alertService.acknowledgeAlert(id);
    }
}
