package com.example.tracking_client;

import com.example.tracking_client.models.ApiLogDto;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@RequiredArgsConstructor
public class HttpClientService {

    private final RestTemplate restTemplate;

    private String collectorUrl = "http://localhost:8080/api/v1/logs";

    public void setCollectorUrl(String url) {
        this.collectorUrl = url;
    }

    public void sendLog(ApiLogDto log) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<ApiLogDto> request = new HttpEntity<>(log, headers);

            restTemplate.postForEntity(collectorUrl, request, String.class);

        } catch (Exception e) {
            System.out.println("Failed to send log: " + e.getMessage());
        }
    }
}
