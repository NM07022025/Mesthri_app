
package com.repository;

import com.model.SignupUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SignupUserRepository extends JpaRepository<SignupUser, String> {
    Optional<SignupUser> findByPhone(String phone);
}
