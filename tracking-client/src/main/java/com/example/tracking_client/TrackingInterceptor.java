package com.example.tracking_client;

import com.example.tracking_client.models.ApiLogDto;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.servlet.HandlerInterceptor;

import java.time.Instant;
import java.util.UUID;

@RequiredArgsConstructor
public class TrackingInterceptor implements HandlerInterceptor {

    private final HttpClientService httpClientService;
    private final String serviceName;
    private final int rateLimit;

    // store start time inside request attribute
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {

        request.setAttribute("startTime", System.currentTimeMillis());

        // generate traceId
        request.setAttribute("traceId", UUID.randomUUID().toString());

        return true;
    }

    // log after response is completed
    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {

        long start = (long) request.getAttribute("startTime");
        long latency = System.currentTimeMillis() - start;

        String traceId = (String) request.getAttribute("traceId");

        ApiLogDto log = ApiLogDto.builder()
                .serviceName(serviceName)
                .endpoint(request.getRequestURI())
                .method(request.getMethod())
                .statusCode(response.getStatus())
                .latencyMs(latency)
                .timestamp(Instant.now())
                .traceId(traceId)
                .build();

        httpClientService.sendLog(log);
    }
}
