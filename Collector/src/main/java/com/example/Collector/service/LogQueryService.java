package com.example.Collector.service;

import com.example.Collector.dto.PagedResponse;
import com.example.Collector.model.ApiLog;
import com.example.Collector.repository.logs.ApiLogRepository;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class LogQueryService {

    private final MongoTemplate logsMongoTemplate;

    public LogQueryService(MongoTemplate logsMongoTemplate) {
        this.logsMongoTemplate = logsMongoTemplate;
    }

    public List<ApiLog> searchLogs(
            String serviceName,
            String endpoint,
            Integer statusCode,
            Long minLatency,
            Long maxLatency,
            Instant from,
            Instant to
    ) {
        Query query = new Query();
        Criteria criteria = new Criteria();

        // Build dynamic filters
        if (serviceName != null && !serviceName.isEmpty()) {
            criteria = criteria.and("serviceName").is(serviceName);
        }

        if (endpoint != null && !endpoint.isEmpty()) {
            criteria = criteria.and("endpoint").is(endpoint);
        }

        if (statusCode != null) {
            criteria = criteria.and("statusCode").is(statusCode);
        }

        if (minLatency != null) {
            criteria = criteria.and("latencyMs").gte(minLatency);
        }

        if (maxLatency != null) {
            criteria = criteria.and("latencyMs").lte(maxLatency);
        }

        if (from != null || to != null) {
            Criteria timeCriteria = Criteria.where("timestamp");
            if (from != null) timeCriteria = timeCriteria.gte(from);
            if (to != null) timeCriteria = timeCriteria.lte(to);
            criteria = criteria.andOperator(timeCriteria);
        }

        query.addCriteria(criteria);

        return logsMongoTemplate.find(query, ApiLog.class, "api_logs");
    }
    public PagedResponse<ApiLog> searchLogsPaginated(
            String serviceName,
            String endpoint,
            Integer statusCode,
            Long minLatency,
            Long maxLatency,
            Instant from,
            Instant to,
            int page,
            int size
    ) {
        Query query = new Query();
        Criteria criteria = new Criteria();

        if (serviceName != null && !serviceName.isEmpty()) {
            criteria = criteria.and("serviceName").is(serviceName);
        }

        if (endpoint != null && !endpoint.isEmpty()) {
            criteria = criteria.and("endpoint").is(endpoint);
        }

        if (statusCode != null) {
            criteria = criteria.and("statusCode").is(statusCode);
        }

        if (minLatency != null) {
            criteria = criteria.and("latencyMs").gte(minLatency);
        }

        if (maxLatency != null) {
            criteria = criteria.and("latencyMs").lte(maxLatency);
        }

        if (from != null || to != null) {
            Criteria timeCriteria = Criteria.where("timestamp");
            if (from != null) timeCriteria = timeCriteria.gte(from);
            if (to != null) timeCriteria = timeCriteria.lte(to);
            criteria = criteria.andOperator(timeCriteria);
        }

        query.addCriteria(criteria);

        long total = logsMongoTemplate.count(query, ApiLog.class);

        // Pagination
        query.skip((long) page * size);
        query.limit(size);
        query.with(org.springframework.data.domain.Sort.by("timestamp").descending());

        List<ApiLog> logs = logsMongoTemplate.find(query, ApiLog.class);
        return new PagedResponse<>(logs, total, page, size);
    }

}
