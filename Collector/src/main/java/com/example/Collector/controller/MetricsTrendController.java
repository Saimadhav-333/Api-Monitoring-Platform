package com.example.Collector.controller;

import com.example.Collector.dto.LogTrendDto;
import com.example.Collector.service.LogsTrendService;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/metrics")
public class MetricsTrendController {

    private final LogsTrendService logsTrendService;

    public MetricsTrendController(LogsTrendService logsTrendService) {
        this.logsTrendService = logsTrendService;
    }

    @GetMapping("/trends")
    public List<LogTrendDto> getTrends(
            @RequestParam(required = false) Instant from,
            @RequestParam(required = false) Instant to
    ) {
        return logsTrendService.getTrends(from, to);
    }
}
