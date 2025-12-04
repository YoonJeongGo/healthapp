package com.example.healthapp.api;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MainController {

    @GetMapping("/main")
    public String main(HttpSession session, Model model) {
        // 세션에서 로그인한 사용자 이름 꺼내오기
        String loginName = (String) session.getAttribute("loginName");

        // 로그인 안 된 경우 → 로그인 페이지로 이동
        if (loginName == null) {
            return "redirect:/login.html";
        }

        // 모델에 이름 담아서 main.html로 전달
        model.addAttribute("loginName", loginName);

        // templates/main.html 렌더링
        return "main";
    }
}
