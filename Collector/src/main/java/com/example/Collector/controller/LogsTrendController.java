package com.example.Collector.controller;

import com.example.Collector.dto.LogTrendDto;
import com.example.Collector.service.LogsTrendService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/logs")
public class LogsTrendController {

    private final LogsTrendService logsTrendService;

    public LogsTrendController(LogsTrendService logsTrendService) {
        this.logsTrendService = logsTrendService;
    }

    /**
     * GET /api/v1/logs/trends
     * Optional query params:
     *   from=2025-12-05T18:00:00Z
     *   to=2025-12-05T19:00:00Z
     *
     * If absent, defaults to last 1 hour.
     */
    @GetMapping("/trends")
    public ResponseEntity<List<LogTrendDto>> getTrends(
            @RequestParam(name = "from", required = false) String fromStr,
            @RequestParam(name = "to", required = false) String toStr
    ) {
        Instant from = null;
        Instant to = null;
        try {
            if (fromStr != null && !fromStr.isBlank()) {
                from = Instant.parse(fromStr.trim());
            }
            if (toStr != null && !toStr.isBlank()) {
                to = Instant.parse(toStr.trim());
            }
        } catch (Exception e) {
            // Bad request if parse fails
            return ResponseEntity.badRequest().build();
        }

        List<LogTrendDto> trends = logsTrendService.getTrends(from, to);
        return ResponseEntity.ok(trends);
    }
}
