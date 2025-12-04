package com.example.healthapp.user;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
@Transactional
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    /* ======================
       중복확인
       ====================== */
    public boolean isUsernameAvailable(String username) {
        if (username == null || username.isBlank()) return false;
        return !repo.existsByUsername(username.trim());
    }

    public boolean isNicknameAvailable(String nickname) {
        if (nickname == null || nickname.isBlank()) return false;
        return !repo.existsByNickname(nickname.trim());
    }

    /* ======================
       회원가입 (저장)
       ====================== */
    public User register(RegisterRequest req) {
        if (req == null) throw new IllegalArgumentException("request is null");
        final String username = safeTrim(req.getUsername());
        if (username == null || username.isEmpty()) {
            throw new IllegalArgumentException("username required");
        }
        if (repo.existsByUsername(username)) {
            throw new IllegalArgumentException("username already exists");
        }

        User u = new User();
        u.setName(safeTrim(req.getName()));
        u.setNickname(safeTrim(req.getNickname()));
        u.setUsername(username);
        u.setPassword(req.getPassword()); // 데모: 해시 없음 (실서비스는 BCrypt 등으로 해시)
        u.setGender(parseGender(req.getGender()));
        u.setBirth(parseBirth(req.getBirth()));
        u.setHeight(req.getHeight());
        u.setWeight(req.getWeight());

        // motivations: null 안전 + 복사
        List<String> src = req.getMotivations();
        if (src != null && !src.isEmpty()) {
            List<String> copy = new ArrayList<>();
            for (String s : src) {
                String v = safeTrim(s);
                if (v != null && !v.isEmpty()) copy.add(v);
            }
            u.setMotivations(copy);
        } else {
            u.setMotivations(new ArrayList<>());
        }

        return repo.save(u);
    }

    /* ======================
       조회(옵션) — 필요시 사용
       ====================== */
    @Transactional(readOnly = true)
    public List<User> findAll() {
        return repo.findAll();
    }

    /* ======================
       유틸
       ====================== */

    private static String safeTrim(String s) {
        return (s == null) ? null : s.trim();
    }

    /** "MALE"/"FEMALE" (대소문자 무시). 그 외/널은 기본 MALE */
    private static Gender parseGender(String raw) {
        if (raw == null) return Gender.MALE;
        String t = raw.trim();
        if ("FEMALE".equalsIgnoreCase(t)) return Gender.FEMALE;
        return Gender.MALE;
    }

    /**
     * 생년월일 문자열 파싱:
     * - "YYYY-MM-DD" → 그대로 파싱
     * - "YYYYMMDD"   → 하이픈 넣어서 파싱
     * - 그 외/널     → null
     */
    private static LocalDate parseBirth(String raw) {
        if (raw == null || raw.isBlank()) return null;
        String s = raw.trim();
        try {
            if (s.matches("^\\d{8}$")) {             // 20010707
                s = s.substring(0,4) + "-" + s.substring(4,6) + "-" + s.substring(6,8);
            }
            return LocalDate.parse(s, DateTimeFormatter.ISO_LOCAL_DATE);
        } catch (Exception ignore) {
            return null;
        }
    }

    /* ==========================================================
       요청 DTO (여기 파일 안에 둬도 되고 별도 클래스로 분리해도 됨)
       ========================================================== */
    public static class RegisterRequest {
        private String name;
        private String nickname;
        private String username;
        private String password;
        private String gender;   // "MALE"/"FEMALE"
        private String birth;    // "YYYY-MM-DD" or "YYYYMMDD"
        private Integer height;
        private Integer weight;
        private List<String> motivations = Collections.emptyList();

        // --- getters / setters ---
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getNickname() { return nickname; }
        public void setNickname(String nickname) { this.nickname = nickname; }
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getGender() { return gender; }
        public void setGender(String gender) { this.gender = gender; }
        public String getBirth() { return birth; }
        public void setBirth(String birth) { this.birth = birth; }
        public Integer getHeight() { return height; }
        public void setHeight(Integer height) { this.height = height; }
        public Integer getWeight() { return weight; }
        public void setWeight(Integer weight) { this.weight = weight; }
        public List<String> getMotivations() { return motivations; }
        public void setMotivations(List<String> motivations) { this.motivations = motivations; }
    }
}
