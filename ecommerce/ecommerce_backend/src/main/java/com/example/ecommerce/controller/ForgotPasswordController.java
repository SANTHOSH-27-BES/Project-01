package com.example.ecommerce.controller;


import com.example.ecommerce.dto.LoginRequest;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.UserRepository;
import com.example.ecommerce.service.MailService;
import com.example.ecommerce.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
public class ForgotPasswordController {

    @Autowired private UserRepository userRepository;

    @Autowired private OtpService otpService;
    @Autowired private MailService mailService;
    @Autowired private PasswordEncoder passwordEncoder;

    private boolean isOtpVerified = false;

    // Step 1— Request OTP
    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestParam String email) {
        String role = null;
        if (userRepository.findByEmail(email).isPresent()) role = "USER";

        if (role == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Email not found");
        }

        String otp = otpService.generateOtp(email);
        mailService.sendOtpMail(email, otp);
        return ResponseEntity.ok("OTP sent successfully to " + role + " email");
    }

    // Step 2 — Verify OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(@RequestParam String email, @RequestParam String otp) {
        boolean valid = otpService.verifyOtp(email, otp);
        if (!valid) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired OTP");
        }
        isOtpVerified = true;
        return ResponseEntity.ok("OTP verified successfully");
    }

    // Step 3 — Reset Password
    @PutMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody LoginRequest request) {
        if (!isOtpVerified)
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body("OTP must be verified before resetting password");

        String email = request.getEmail();
        String encodedPassword = passwordEncoder.encode(request.getPassword());
        boolean passwordUpdated = false;

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setPassword(encodedPassword);
            userRepository.save(user);
            passwordUpdated = true;
        }

        if (!passwordUpdated)
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No account found with this email");

        otpService.clearOtp(email);
        isOtpVerified = false;

        return ResponseEntity.ok("Password reset successfully!");
    }
}