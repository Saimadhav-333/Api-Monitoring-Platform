package com.example.Collector.service;

import com.example.Collector.dto.MetricsResponse;
import com.example.Collector.model.ApiLog;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.aggregation.Aggregation;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;


@Service
public class MetricsService {

    private final MongoTemplate logsMongoTemplate;
    private final long latencyThreshold;

    public MetricsService(MongoTemplate logsMongoTemplate,
                          @Value("${monitoring.alert.latencyMsThreshold:500}") long latencyThreshold) {
        this.logsMongoTemplate = logsMongoTemplate;
        this.latencyThreshold = latencyThreshold;
    }

    public MetricsResponse getOverviewMetrics() {

        // Total logs
        long totalLogs = logsMongoTemplate.count(new Query(), ApiLog.class);

        // Slow requests (> threshold)
        Query slowQuery = new Query();
        slowQuery.addCriteria(Criteria.where("latencyMs").gt(latencyThreshold));
        long slowRequests = logsMongoTemplate.count(slowQuery, ApiLog.class);

        // Error requests (statusCode >= 500)
        Query errorQuery = new Query();
        errorQuery.addCriteria(Criteria.where("statusCode").gte(500));
        long errorRequests = logsMongoTemplate.count(errorQuery, ApiLog.class);

        // Avg latency (aggregation)
        Aggregation avgAgg = Aggregation.newAggregation(
                Aggregation.group().avg("latencyMs").as("avgLatency")
        );

        Map<String, Object> avgResult =
                logsMongoTemplate.aggregate(avgAgg, "api_logs", Map.class)
                        .getUniqueMappedResult();

        double avgLatency = avgResult != null && avgResult.get("avgLatency") != null
                ? ((Number) avgResult.get("avgLatency")).doubleValue()
                : 0.0;

        // Top slow endpoints (group by endpoint, avg latency)
        // Top slow endpoints (group by endpoint, avg latency)
        Aggregation slowAgg = Aggregation.newAggregation(
                Aggregation.group("endpoint")
                        .avg("latencyMs").as("avgLatency"),
                Aggregation.sort(Sort.by(Sort.Direction.DESC, "avgLatency")),
                Aggregation.limit(5)
        );

// FIX: convert raw Map → Map<String, Object>
        List<Map<String, Object>> topSlowEndpoints = logsMongoTemplate
                .aggregate(slowAgg, "api_logs", Map.class)
                .getMappedResults()
                .stream()
                .map(m -> (Map<String, Object>) m)
                .toList();


        return new MetricsResponse(
                totalLogs,
                slowRequests,
                errorRequests,
                avgLatency,
                topSlowEndpoints
        );
    }
}
