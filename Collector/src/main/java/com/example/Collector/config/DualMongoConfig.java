package com.example.Collector.config;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.mongo.MongoProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.*;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.core.*;
import org.springframework.data.mongodb.core.mapping.MongoMappingContext;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@Configuration
public class DualMongoConfig {

    @Bean
    @ConfigurationProperties(prefix = "spring.data.mongodb")
    public MongoProperties logsMongoProperties() {
        return new MongoProperties();
    }

    @Bean
    @ConfigurationProperties(prefix = "collector.metadata")
    public MongoProperties metadataMongoProperties() {
        return new MongoProperties();
    }

    // Logs DB: default Spring Data Mongo uses 'spring.data.mongodb'
    @Bean(name = "logsMongoClient")
    public MongoClient logsMongoClient() {
        String uri = logsMongoProperties().getUri();
        return MongoClients.create(uri);
    }

    @Bean(name = "logsMongoTemplate")
    public MongoTemplate logsMongoTemplate(@Qualifier("logsMongoClient") MongoClient client) {
        return new MongoTemplate(client, logsMongoProperties().getDatabase());
    }

    // Metadata DB
    @Bean(name = "metadataMongoClient")
    public MongoClient metadataMongoClient() {
        String uri = metadataMongoProperties().getUri();
        return MongoClients.create(uri);
    }

    @Bean(name = "metadataMongoTemplate")
    public MongoTemplate metadataMongoTemplate(@Qualifier("metadataMongoClient") MongoClient client) {
        return new MongoTemplate(client, metadataMongoProperties().getDatabase());
    }
}

