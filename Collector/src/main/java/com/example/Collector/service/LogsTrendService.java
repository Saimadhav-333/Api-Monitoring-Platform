package com.example.Collector.service;

import com.example.Collector.dto.LogTrendDto;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.*;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LogsTrendService {

    private final MongoTemplate logsMongoTemplate; // IMPORTANT: use @Qualifier in constructor if needed

    public List<LogTrendDto> getTrends(Instant from, Instant to) {

        MatchOperation match = Aggregation.match(new Criteria());

        if (from != null && to != null) {
            match = Aggregation.match(
                    Criteria.where("timestamp").gte(from).lte(to)
            );
        }

        Aggregation agg = Aggregation.newAggregation(
                match,
                Aggregation.project("timestamp")
                        .andExpression("{$dateTrunc: {date: \"$timestamp\", unit: \"minute\"}}")
                        .as("minute"),
                Aggregation.group("minute").count().as("count"),
                Aggregation.sort(Sort.Direction.ASC, "_id")
        );

        AggregationResults<org.bson.Document> results =
                logsMongoTemplate.aggregate(agg, "api_logs", org.bson.Document.class);

        return results.getMappedResults().stream()
                .map(doc -> new LogTrendDto(
                        doc.get("_id").toString(),       // _id holds minute field
                        doc.getInteger("count", 0)
                ))
                .collect(Collectors.toList());
    }
}
