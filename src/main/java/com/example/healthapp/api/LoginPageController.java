package com.example.healthapp.api;

import com.example.healthapp.user.User;
import com.example.healthapp.user.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class LoginPageController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // ★ 롬복 대신 직접 생성자 작성
    public LoginPageController(UserRepository userRepository,
                               PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // 로그인 폼 제출 처리 (/static/login.html 의 form action="/login")
    @PostMapping("/login")
    public String login(@RequestParam("username") String username,
                        @RequestParam("password") String password,
                        HttpSession session) {

        User u = userRepository.findByUsername(username).orElse(null);
        if (u == null || !passwordEncoder.matches(password, u.getPassword())) {
            return "redirect:/login.html?error=1";
        }

        // 로그인 성공 → 세션에 이름/아이디 저장
        session.setAttribute("loginName", u.getName());
        session.setAttribute("loginUserId", u.getId());

        return "redirect:/main";
    }
}
