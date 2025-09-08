
package com.repository;

import com.model.SignupUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SignupUserRepository extends JpaRepository<SignupUser, String> {
    SignupUser findByPhone(String phone);
}
