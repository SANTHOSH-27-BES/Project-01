package com.example.ecommerce.dto;

public class JwtResponse {

    private String msg;
    private String token;
    private String role;
    private Long userId;


    public Long getUserId() {
        return userId;
    }

    public void setId(Long userId) {
        this.userId = userId;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getMsg() {
        return msg;
    }

    public void setMsg(String msg) {
        this.msg = msg;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public JwtResponse(String msg,String token, String role,Long userId) {
        this.msg = msg;
        this.token = token;
        this.role=role;
        this.userId=userId;
    }
}
