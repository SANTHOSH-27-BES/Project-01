package com.example.ecommerce.config;

import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepo;

    public DataLoader(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        // create a default admin if absent
        String adminEmail = "admin@example.com";
        if (userRepo.findByEmail(adminEmail).isEmpty()) {
            User admin = new User();
            admin.setName("Default Admin");
            admin.setEmail(adminEmail);
            // password: admin123 (bcrypt) — better change in production
            org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder enc = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();
            admin.setPassword(enc.encode("admin123"));
            admin.setRole("ADMIN");
            admin.setEnabled(true);
            userRepo.save(admin);
            System.out.println("Created default admin -> admin@example.com / admin123");
        }
    }
}
