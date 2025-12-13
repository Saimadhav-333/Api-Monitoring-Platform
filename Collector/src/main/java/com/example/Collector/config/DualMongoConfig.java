package com.example.Collector.config;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.mongo.MongoProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.*;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;
@Configuration
public class DualMongoConfig {

    // ---------- LOGS DATABASE ----------

    @Bean
    @ConfigurationProperties(prefix = "spring.data.mongodb")
    public MongoProperties logsMongoProperties() {
        return new MongoProperties();
    }

    @Bean
    public MongoClient logsMongoClient() {
        return MongoClients.create(logsMongoProperties().getUri());
    }

    @Bean
    public MongoTemplate logsMongoTemplate() {
        return new MongoTemplate(
                logsMongoClient(),
                logsMongoProperties().getDatabase()
        );
    }

    // Enable ONLY logs repositories here
    @EnableMongoRepositories(
            basePackages = "com.example.Collector.repository.logs",
            mongoTemplateRef = "logsMongoTemplate"
    )
    static class LogsMongoConfig {
    }

    // ---------- METADATA DATABASE ----------

    @Bean
    @ConfigurationProperties(prefix = "collector.metadata")
    public MongoProperties metadataMongoProperties() {
        return new MongoProperties();
    }

    @Bean
    public MongoClient metadataMongoClient() {
        return MongoClients.create(metadataMongoProperties().getUri());
    }

    @Bean
    public MongoTemplate metadataMongoTemplate() {
        return new MongoTemplate(
                metadataMongoClient(),
                metadataMongoProperties().getDatabase()
        );
    }

    @EnableMongoRepositories(
            basePackages = {
                    "com.example.Collector.repository.metadata",
                    "com.example.Collector.auth.repository"   // ✅ ADD THIS
            },
            mongoTemplateRef = "metadataMongoTemplate"
    )
    static class MetadataMongoConfig {
    }

}
