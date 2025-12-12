package com.example.Collector.controller;

import com.example.Collector.dto.MetricsResponse;
import com.example.Collector.service.MetricsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/metrics")
@CrossOrigin(origins = "*")  // Allow frontend access
public class MetricsController {

    private final MetricsService metricsService;

    public MetricsController(MetricsService metricsService) {
        this.metricsService = metricsService;
    }

    /**
     * GET /api/v1/metrics/overview
     * Returns total logs, slow logs, error logs, avg latency, top slow endpoints
     */
    @GetMapping("/overview")
    public ResponseEntity<MetricsResponse> getOverviewMetrics() {
        return ResponseEntity.ok(metricsService.getOverviewMetrics());
    }
}
