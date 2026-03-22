package com.jspiders.airline;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableCaching
@EnableScheduling
public class AirlineManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(AirlineManagementApplication.class, args);
        System.out.println("========================================");
        System.out.println("  Airline Management System Started!");
        System.out.println("  Port: 8080");
        System.out.println("  Swagger: http://localhost:8080/swagger-ui.html");
        System.out.println("========================================");
    }
}
