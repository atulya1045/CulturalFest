package com.fsd.event.service;

import com.fsd.event.entity.User;
import java.util.Optional;

public interface UserService {
    User getUserById(Long id);
    Optional<User> findByUsername(String username);
} 