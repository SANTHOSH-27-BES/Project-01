package com.example.ecommerce.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendOtpMail(String toEmail, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Password Reset OTP - Ecommerce");
        message.setText("Dear User,\n\nYour OTP for password reset is: " + otp
                + "\n\nIt will expire in 5 minutes.\n\nRegards,\nEcommerce Team");
        mailSender.send(message);
    }
}
