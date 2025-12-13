package com.example.Collector.auth.config;

import com.example.Collector.auth.model.User;
import com.example.Collector.auth.model.Role; // ✅ REQUIRED
import com.example.Collector.auth.repository.UserRepository;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class UserDataLoader {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserDataLoader(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @EventListener
    public void loadUsers(ContextRefreshedEvent event) {

        if (userRepository.findByUsername("admin").isEmpty()) {
            userRepository.save(
                    User.builder()
                            .username("admin")
                            .password(encoder.encode("admin123"))
                            .role(Role.ADMIN)   // ✅ NOW WORKS
                            .build()
            );
        }
    }
}
