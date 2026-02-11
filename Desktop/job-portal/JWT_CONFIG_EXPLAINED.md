# JWT Configuration - Two Approaches Explained

## Overview

There are two common ways to read configuration properties in Spring Boot applications. This project uses **@ConfigurationProperties** (the better approach).

---

## Approach 1: Using @Value (Simple but Limited)

### Code Example:
```java
@Component
public class JwtTokenProvider {
    
    @Value("${jwt.secret}")
    private String jwtSecret;
    
    @Value("${jwt.expiration}")
    private long jwtExpiration;
    
    // Use jwtSecret and jwtExpiration
}
```

### Pros:
✅ Simple and straightforward  
✅ Good for 1-2 properties  
✅ No additional configuration class needed

### Cons:
❌ Properties are scattered across the codebase  
❌ No type safety  
❌ No validation support  
❌ Hard to test (can't easily mock properties)  
❌ No IDE autocomplete  
❌ Not recommended for grouped properties

---

## Approach 2: Using @ConfigurationProperties (Recommended) ✅

### Code Example:

**Step 1: Create Configuration Class**
```java
@Configuration
@ConfigurationProperties(prefix = "jwt")
@Getter
@Setter
public class JwtConfig {
    private String secret;
    private long expiration;
    private long refreshExpiration;
}
```

**Step 2: Use in Service/Component**
```java
@Component
@RequiredArgsConstructor
public class JwtTokenProvider {
    
    private final JwtConfig jwtConfig;
    
    public String generateToken() {
        // Use jwtConfig.getSecret()
        // Use jwtConfig.getExpiration()
    }
}
```

**Step 3: Properties in application.yml**
```yaml
jwt:
  secret: your-secret-key
  expiration: 86400000
  refresh-expiration: 604800000
```

### Pros:
✅ **Type-safe**: Properties are strongly typed  
✅ **Grouped**: All related properties in one place  
✅ **Validation**: Can add @Validated and validation annotations  
✅ **Testable**: Easy to mock in tests  
✅ **IDE Support**: Autocomplete for properties  
✅ **Maintainable**: Easier to manage related properties  
✅ **Spring Boot Recommended**: Official best practice  
✅ **Metadata**: Can generate spring-configuration-metadata.json

---

## Our Project Implementation

We use **@ConfigurationProperties** approach with JwtConfig.java

**This is the professional, production-ready way!** 🚀
