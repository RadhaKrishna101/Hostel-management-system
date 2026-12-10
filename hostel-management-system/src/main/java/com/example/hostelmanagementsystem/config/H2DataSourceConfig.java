package com.example.hostelmanagementsystem.config;

import javax.sql.DataSource;

import org.springframework.boot.jdbc.DataSourceBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/**
 * Default embedded H2 database (used whenever the "mysql" profile is NOT active).
 * Credentials are fixed here so environment variables or old files on the PC
 * cannot cause "Wrong user name or password".
 */
@Configuration
@Profile("!mysql")
public class H2DataSourceConfig {

    @Bean
    public DataSource dataSource() {
        return DataSourceBuilder.create()
                .driverClassName("org.h2.Driver")
                .url("jdbc:h2:file:./data/hostel_v2;MODE=MySQL")
                .username("hostel")
                .password("hostel123")
                .build();
    }
}
