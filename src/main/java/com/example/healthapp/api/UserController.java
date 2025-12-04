package com.example.healthapp.api;

import com.example.healthapp.user.User;
import com.example.healthapp.user.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // 회원가입
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User req) {
        if (req.getUsername() == null || req.getPassword() == null || req.getName() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "name, username, password are required"));
        }
        if (userRepository.existsByUsername(req.getUsername())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "username already exists"));
        }
        if (req.getNickname() != null && userRepository.existsByNickname(req.getNickname())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "nickname already exists"));
        }

        req.setPassword(passwordEncoder.encode(req.getPassword()));
        User saved = userRepository.save(req);

        Map<String, Object> res = new HashMap<>();
        res.put("id", saved.getId());
        res.put("username", saved.getUsername());
        res.put("name", saved.getName());
        res.put("nickname", saved.getNickname());
        return ResponseEntity.ok(res);
    }

    // 아이디 중복확인
    @GetMapping("/check-username/{username}")
    public ResponseEntity<?> checkUsername(@PathVariable String username) {
        return ResponseEntity.ok(Map.of("exists", userRepository.existsByUsername(username)));
    }

    // 닉네임 중복확인
    @GetMapping("/check-nickname/{nickname}")
    public ResponseEntity<?> checkNickname(@PathVariable String nickname) {
        return ResponseEntity.ok(Map.of("exists", userRepository.existsByNickname(nickname)));
    }

    // 단건 조회 (예: /api/users/ekdms8801)
    @GetMapping("/{username}")
    public ResponseEntity<?> get(@PathVariable String username) {
        return userRepository.findByUsername(username)
                .map(u -> {
                    Map<String, Object> res = new HashMap<>();
                    res.put("id", u.getId());
                    res.put("username", u.getUsername());
                    res.put("name", u.getName());
                    res.put("nickname", u.getNickname());
                    return ResponseEntity.ok(res);
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "not found")));
    }
}
