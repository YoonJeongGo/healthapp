package com.example.healthapp.api;

import com.example.healthapp.user.AppUser;
import com.example.healthapp.user.AppUserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.time.format.ResolverStyle;
import java.time.temporal.ChronoField;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AppUserRepository userRepo;

    public AuthController(AppUserRepository userRepo) {
        this.userRepo = userRepo;
    }

    // ====== DTO ======
    public record LoginReq(String username, String password) {}

    // height/weight/birth를 String으로 받아 유연 파싱
    public record RegisterReq(
            String name,
            String nickname,
            String username,
            String password,
            String gender,   // "MALE" | "FEMALE" | null
            String birth,    // "YYYY-MM-DD" / "YYYY/MM/DD" / "YYYY.M.D" / "20010131" 등
            String height,   // "175" / "175cm" / "" 등 문자열 가능
            String weight    // "77" / "77kg" / "" 등 문자열 가능
    ) {}

    /* ================= 로그인 ================= */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginReq req, HttpServletRequest request) {
        if (req == null || req.username() == null || req.password() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error","bad_request","message","username/password required"));
        }
        String u = req.username().trim();
        String p = req.password();

        AppUser user = userRepo.findByUsernameIgnoreCase(u).orElse(null);
        if (user == null || !user.getPassword().equals(p)) { // 개발용 평문 비교
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error","invalid_credentials","message","아이디 혹은 비밀번호가 올바르지 않습니다."));
        }

        HttpSession session = request.getSession(true);
        session.setAttribute("LOGIN_USER_ID", user.getId());

        return ResponseEntity.ok(toMePayload(user));
    }

    /* ================= 내 정보(세션) ================= */
    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        Object uid = (session == null) ? null : session.getAttribute("LOGIN_USER_ID");
        if (uid == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error","unauthorized","message","로그인이 필요합니다."));
        }
        Long id = (Long) uid;
        Optional<AppUser> ou = userRepo.findById(id);
        if (ou.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error","unauthorized","message","세션이 유효하지 않습니다."));
        }
        return ResponseEntity.ok(toMePayload(ou.get()));
    }

    /* ================= 로그아웃 ================= */
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session != null) session.invalidate();
        return ResponseEntity.ok(Map.of("ok", true));
    }

    /* ================= 중복확인 ================= */
    @GetMapping("/check-username")
    public Map<String, Object> checkUsername(@RequestParam String username) {
        boolean available = userRepo.isUsernameAvailable(username.trim());
        return Map.of("available", available);
    }

    @GetMapping("/check-nickname")
    public Map<String, Object> checkNickname(@RequestParam String nickname) {
        boolean available = userRepo.isNicknameAvailable(nickname.trim());
        return Map.of("available", available);
    }

    /* ================= 회원가입(저장) ================= */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterReq req) {
        if (req == null || blank(req.username()) || blank(req.password()) || blank(req.name())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error","bad_request","message","name/username/password required"));
        }
        String username = req.username().trim();
        if (!userRepo.isUsernameAvailable(username)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error","conflict","message","이미 사용 중인 아이디입니다."));
        }

        AppUser u = new AppUser();
        u.setName(req.name());
        u.setNickname(blank(req.nickname()) ? null : req.nickname().trim());
        u.setUsername(username);
        u.setPassword(req.password()); // 개발용 평문 (운영은 BCrypt!)

        // gender
        if (!blank(req.gender())) {
            u.setGender(req.gender().trim());
        }

        // 생년월일: 다양한 포맷 지원
        LocalDate birth = parseFlexibleBirth(req.birth());
        u.setBirth(birth);

        // 키/몸무게: "175", "175cm", " 175 " 모두 허용
        u.setHeight(parseIntSafe(req.height()));
        u.setWeight(parseIntSafe(req.weight()));

        userRepo.save(u);

        return ResponseEntity.ok(toMePayload(u));
    }

    /* ================= 유틸 ================= */

    private static boolean blank(String s) {
        return s == null || s.trim().isEmpty();
    }

    // 숫자만 추출해서 정수로 (없으면 null)
    private static Integer parseIntSafe(String v) {
        if (blank(v)) return null;
        String digits = v.replaceAll("[^0-9-]", ""); // 음수 방지 필요 없으면 [^0-9]
        if (digits.isEmpty() || digits.equals("-")) return null;
        try {
            return Integer.parseInt(digits);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    // 다양한 생일 포맷 허용: yyyyMMdd, yyyy-MM-dd, yyyy/M/d, yyyy.M.d 등
    private static LocalDate parseFlexibleBirth(String v) {
        if (blank(v)) return null;

        // 1) 먼저 완전 숫자만인 경우(yyyyMMdd)
        String onlyDigits = v.replaceAll("[^0-9]", "");
        if (onlyDigits.length() == 8) {
            try {
                return LocalDate.parse(onlyDigits, DateTimeFormatter.ofPattern("yyyyMMdd"));
            } catch (Exception ignore) {}
        }

        // 2) 다양한 구분자/한 자리 월·일 허용
        List<DateTimeFormatter> fmts = List.of(
                new DateTimeFormatterBuilder()
                        .appendPattern("yyyy")
                        .appendLiteral('-')
                        .appendValue(ChronoField.MONTH_OF_YEAR, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .appendLiteral('-')
                        .appendValue(ChronoField.DAY_OF_MONTH, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .toFormatter()
                        .withResolverStyle(ResolverStyle.SMART),
                new DateTimeFormatterBuilder()
                        .appendPattern("yyyy")
                        .appendLiteral('/')
                        .appendValue(ChronoField.MONTH_OF_YEAR, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .appendLiteral('/')
                        .appendValue(ChronoField.DAY_OF_MONTH, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .toFormatter()
                        .withResolverStyle(ResolverStyle.SMART),
                new DateTimeFormatterBuilder()
                        .appendPattern("yyyy")
                        .appendLiteral('.')
                        .appendValue(ChronoField.MONTH_OF_YEAR, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .appendLiteral('.')
                        .appendValue(ChronoField.DAY_OF_MONTH, 1, 2, java.time.format.SignStyle.NOT_NEGATIVE)
                        .toFormatter()
                        .withResolverStyle(ResolverStyle.SMART)
        );

        for (DateTimeFormatter f : fmts) {
            try {
                return LocalDate.parse(v.trim(), f);
            } catch (Exception ignore) { }
        }
        return null; // 파싱 실패 시 null
    }

    private static Map<String, Object> toMePayload(AppUser u) {
        return Map.of(
                "id", u.getId(),
                "username", u.getUsername(),
                "nickname", u.getNickname(),
                "name", u.getName(),
                "gender", u.getGender(),
                "birth", u.getBirth(),   // LocalDate → "YYYY-MM-DD" 로 직렬화
                "height", u.getHeight(),
                "weight", u.getWeight()
        );
    }
}
