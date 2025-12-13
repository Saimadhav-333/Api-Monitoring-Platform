package com.example.tracking_client;

import com.example.tracking_client.models.ApiLogDto;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.servlet.HandlerInterceptor;

import java.time.Instant;

public class TrackingInterceptor implements HandlerInterceptor {

    private final HttpClientService httpClientService;
    private final String serviceName;
    private final int rateLimit;

    public TrackingInterceptor(
            HttpClientService httpClientService,
            String serviceName,
            int rateLimit
    ) {
        this.httpClientService = httpClientService;
        this.serviceName = serviceName;
        this.rateLimit = rateLimit;
    }

    // 1️⃣ Store start time
    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) {

        request.setAttribute("startTime", System.currentTimeMillis());
        return true;
    }

    // 2️⃣ Log AFTER request completes
    @Override
    public void afterCompletion(HttpServletRequest request,
                                HttpServletResponse response,
                                Object handler,
                                Exception ex) {

        // ❌ Ignore Spring default error endpoint
        if ("/error".equals(request.getRequestURI())) {
            return;
        }

        Long startTime = (Long) request.getAttribute("startTime");
        long latency = startTime != null
                ? System.currentTimeMillis() - startTime
                : 0;

        int statusCode;
        if (ex != null) {
            statusCode = HttpServletResponse.SC_INTERNAL_SERVER_ERROR;
        } else {
            statusCode = response.getStatus();
        }

        ApiLogDto log = ApiLogDto.builder()
                .serviceName(serviceName)
                .endpoint(request.getRequestURI())
                .method(request.getMethod())
                .statusCode(statusCode)
                .latencyMs(latency)
                .timestamp(Instant.now())
                .build();

        httpClientService.sendLog(log);
    }
}
