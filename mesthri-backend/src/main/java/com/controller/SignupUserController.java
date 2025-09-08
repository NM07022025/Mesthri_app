
package com.controller;

import com.model.SignupUser;
import com.service.SignupUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class SignupUserController {

    @Autowired
    private SignupUserService signupUserService;

    @PostMapping("/signup")
    public ResponseEntity<?> signUp(@RequestBody SignupUser user) {
        System.out.println("Received signup request for user: " + user.getFullName());
        try {
            SignupUser savedUser = signupUserService.registerUser(user);
            return ResponseEntity.ok(Map.of(
                "message", "Signup successful",
                "userId", savedUser.getUserId(),
                "fullName", savedUser.getFullName()
            ));
        } catch (RuntimeException e) {
            System.out.println("Error during signup: " + e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
