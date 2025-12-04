package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class LoginController {

    @Autowired
    private LoginRepository loginRepository;   // ✅ only change here

    @PostMapping("/register")
    public LoginModel registerlogin(@RequestBody LoginModel login) {
        return loginRepository.save(login);    // ✅ changed here
    }

    @PostMapping("/login")
    public String loginlogin(@RequestBody LoginModel login) {
        if (login.getUsername().equals("Sounthi@2003") && login.getPassword().equals("2003")) {
            return "Login Successful";
        }
        return loginRepository.findByUsernameAndPassword(login.getUsername(), login.getPassword())   // ✅ changed
                .map(u -> "Login Successful")
                .orElse("Invalid username or password");
    }
}
