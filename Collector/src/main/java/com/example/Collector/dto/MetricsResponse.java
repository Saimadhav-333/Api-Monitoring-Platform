package com.example.Collector.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
public class MetricsResponse {
    private long totalLogs;
    private long slowRequests;
    private long errorRequests;
    private double avgLatency;
    private List<Map<String, Object>> topSlowEndpoints;
}
