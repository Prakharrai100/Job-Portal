package com.jobportal.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * Configuration class for JWT properties.
 * Reads JWT configuration from application.yml with prefix "jwt"
 */
@Configuration
@ConfigurationProperties(prefix = "jwt")
@Getter
@Setter
public class JwtConfig {

    /**
     * Secret key for signing JWT tokens
     * Should be a strong, random Base64-encoded string in production
     */
    private String secret;

    /**
     * Token expiration time in milliseconds
     * Default: 86400000 ms (24 hours)
     */
    private long expiration;

    /**
     * Refresh token expiration time in milliseconds
     * Default: 604800000 ms (7 days)
     */
    private long refreshExpiration;
}
