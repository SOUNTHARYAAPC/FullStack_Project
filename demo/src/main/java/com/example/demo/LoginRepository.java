package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface LoginRepository extends JpaRepository<LoginModel, Long> {
    Optional<LoginModel> findByUsernameAndPassword(String username, String password);
}