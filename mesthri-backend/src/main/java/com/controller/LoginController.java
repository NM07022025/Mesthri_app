
package com.controller;

import com.model.SignupUser;
import com.service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {

    @Autowired
    private LoginService loginService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String phone = loginRequest.get("phone");
        String password = loginRequest.get("password");

        if (phone == null || password == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Please provide the login credentials"));
        }

        try {
            SignupUser user = loginService.authenticateUser(phone, password);
            return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "userId", user.getUserId(),
                "fullName", user.getFullName()
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Either the phone number or password are incorrect"));
        }
    }
}
