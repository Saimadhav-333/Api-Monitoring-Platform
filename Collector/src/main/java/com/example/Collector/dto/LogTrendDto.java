package com.example.Collector.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LogTrendDto {
    private String timestamp; // must match frontend expectation
    private int count;
}
