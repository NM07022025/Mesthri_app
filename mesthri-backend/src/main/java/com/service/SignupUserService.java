
package com.service;

import com.model.SignupUser;
import com.repository.SignupUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class SignupUserService {
    
    @Autowired
    private SignupUserRepository signupUserRepository;

    @Transactional
    public SignupUser registerUser(SignupUser user) {
        System.out.println("Attempting to register user: " + user.getFullName());
        System.out.println("Phone: " + user.getPhone());
        
        if (signupUserRepository.findByPhone(user.getPhone()).isPresent()) {
            System.out.println("Phone number already registered: " + user.getPhone());
            throw new RuntimeException("Phone number already registered");
        }
        
        user.setUserId(generateUserId());
        System.out.println("Generated userId: " + user.getUserId());
        
        System.out.println("Attempting to save user to database...");
        SignupUser savedUser = signupUserRepository.save(user);
        System.out.println("User saved successfully with ID: " + savedUser.getUserId());
        
        return savedUser;
    }

    private String generateUserId() {
        return UUID.randomUUID().toString().substring(0, 4);
    }
}
