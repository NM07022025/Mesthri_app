package com;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("com.model")
@EnableJpaRepositories("com.repository")
@ComponentScan(basePackages = {"com.controller", "com.service", "com.config"})
public class MesthriBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(MesthriBackendApplication.class, args);
    }
}