package com.example.Collector.repository.metadata;

import com.example.Collector.model.Alert;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AlertRepository extends MongoRepository<Alert, String> {
    List<Alert> findByServiceName(String serviceName);
    List<Alert> findByServiceNameAndEndpoint(String serviceName, String endpoint);

    Optional<Alert> findByServiceNameAndEndpointAndType(String serviceName, String endpoint, String type);
}


