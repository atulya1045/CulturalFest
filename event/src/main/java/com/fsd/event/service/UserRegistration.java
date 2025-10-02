// package com.fsd.event.service;

// import com.fsd.event.dto.Userdto;
// import com.fsd.event.model.Role;
// import com.fsd.event.model.User;
// import com.fsd.event.repository.UserRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// @Service
// public class UserRegistration {
    
//     @Autowired
//     private UserRepository userRepository;
    
//     @Autowired
//     private PasswordEncoder passwordEncoder;  // ✅ Autowired BCryptPasswordEncoder

//     public String registerUser(Userdto userDTO) {
//         if (userRepository.findByEmail(userDTO.getEmail()).isPresent()) {
//             return "Email already exists!";
//         }
        
//         User user = new User();
//         user.setUsername(userDTO.getUsername());
//         user.setEmail(userDTO.getEmail());
//         user.setPassword(passwordEncoder.encode(userDTO.getPassword())); // ✅ Hash password
//         user.setRole(userDTO.getRole()); // ✅ Assign role (ADMIN/USER)

//         userRepository.save(user);
//         return "User registered successfully!";
//     }
// }
