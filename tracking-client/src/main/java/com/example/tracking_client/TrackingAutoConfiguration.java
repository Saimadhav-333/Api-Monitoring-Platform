package com.example.tracking_client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class TrackingAutoConfiguration implements WebMvcConfigurer {

    @Value("${tracking.service-name:unknown-service}")
    private String serviceName;

    @Value("${tracking.rate-limit:100}")
    private int rateLimit;

    // 1️⃣ Provide RestTemplate as bean
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }

    // 2️⃣ Provide HttpClientService as bean
    @Bean
    public HttpClientService httpClientService(RestTemplate restTemplate) {
        return new HttpClientService(restTemplate);
    }

    // 3️⃣ Register interceptor
    @Bean
    public TrackingInterceptor trackingInterceptor(HttpClientService httpClientService) {
        return new TrackingInterceptor(httpClientService, serviceName, rateLimit);
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(trackingInterceptor(httpClientService(restTemplate())));
    }
}
