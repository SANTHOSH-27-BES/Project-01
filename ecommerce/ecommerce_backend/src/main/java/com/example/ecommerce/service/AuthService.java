package com.example.ecommerce.service;

import com.example.ecommerce.dto.JwtResponse;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.UserRepository;
import com.example.ecommerce.security.JwtUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpSession;

@Service
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthService(UserRepository userRepo, PasswordEncoder passwordEncoder,JwtUtils jwtUtils) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    public User register(String name, String email, String rawPassword) {
        if (userRepo.findByEmail(email).isPresent()) throw new RuntimeException("Email already exists");
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole("USER");
        return userRepo.save(user);
    }

    public JwtResponse login(String email, String password, HttpSession session) {
        User user = userRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("Invalid creds"));
        if (!passwordEncoder.matches(password, user.getPassword())) throw new RuntimeException("Invalid creds");
        String token = jwtUtils.generateJwtToken(user.getId(), user.getRole());
        session.setAttribute("JWT_TOKEN", token);
        session.setAttribute("USER_ID", user.getId());
        session.setAttribute("USER_ROLE", user.getRole());
        return new JwtResponse("login successful",token,user.getRole(),user.getId());
    }

    public void logout(HttpSession session) {
        if (session != null) session.invalidate();
    }
}

