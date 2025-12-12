package com.example.Collector.controller;
import com.example.Collector.dto.ApiLogDto;
import com.example.Collector.dto.PagedResponse;
import com.example.Collector.model.ApiLog;
import com.example.Collector.service.LogIngestionService;
import com.example.Collector.service.LogQueryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/logs")
public class LogController {

    private final LogIngestionService ingestionService;
    private final LogQueryService logQueryService;

    public LogController(LogIngestionService ingestionService, LogQueryService logQueryService) {
        this.ingestionService = ingestionService;
        this.logQueryService = logQueryService;
    }


    // -----------------------------
    // 1. SINGLE LOG INGESTION
    // -----------------------------
    @PostMapping
    public ResponseEntity<ApiLog> ingestSingle(@Valid @RequestBody ApiLogDto dto) {
        ApiLog saved = ingestionService.ingestSingle(dto);
        return ResponseEntity.ok(saved);
    }

    // -----------------------------
    // 2. BATCH LOG INGESTION
    // -----------------------------
    @PostMapping("/batch")
    public ResponseEntity<List<ApiLog>> ingestBatch(@Valid @RequestBody List<ApiLogDto> dtos) {
        List<ApiLog> saved = ingestionService.ingestBatch(dtos);
        return ResponseEntity.ok(saved);
    }

    // OPTIONAL: GET ALL LOGS (Only works if you created the method in service)
    @GetMapping
    public ResponseEntity<List<ApiLog>> getAllLogs() {
        return ResponseEntity.ok(ingestionService.getAllLogs());
    }


    @GetMapping("/search")
    public ResponseEntity<PagedResponse<ApiLog>> searchLogs(
            @RequestParam(required = false) String serviceName,
            @RequestParam(required = false) String endpoint,
            @RequestParam(required = false) Integer statusCode,
            @RequestParam(required = false) Long minLatency,
            @RequestParam(required = false) Long maxLatency,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Instant fromInstant = (from != null) ? Instant.parse(from.trim()) : null;
        Instant toInstant = (to != null) ? Instant.parse(to.trim()) : null;

        PagedResponse<ApiLog> response = logQueryService.searchLogsPaginated(
                serviceName,
                endpoint,
                statusCode,
                minLatency,
                maxLatency,
                fromInstant,
                toInstant,
                page,
                size
        );
        return ResponseEntity.ok(response);
    }



}
