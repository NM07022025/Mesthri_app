
package com.service;

import com.model.SignupUser;
import com.repository.SignupUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    @Autowired
    private SignupUserRepository signupUserRepository;

    public SignupUser authenticateUser(String phone, String password) {
        SignupUser user = signupUserRepository.findByPhone(phone)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }
}
