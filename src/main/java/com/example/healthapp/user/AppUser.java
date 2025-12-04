package com.example.healthapp.user;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "APP_USER",
        indexes = {
                @Index(name = "idx_user_username", columnList = "username", unique = true),
                @Index(name = "idx_user_nickname", columnList = "nickname")
        })
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String nickname;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false) // 데모: 평문 (운영은 해시)
    private String password;

    // gender가 enum이면:
    // @Enumerated(EnumType.STRING)
    // private Gender gender = Gender.MALE;
    private String gender = "MALE";

    private LocalDate birth;
    private Integer height; // cm
    private Integer weight; // kg

    // ====== null-safe helper getters (컨트롤러 직렬화용) ======
    public String getnicknameSafe() {
        return nickname == null || nickname.isBlank() ? "" : nickname;
    }
    public String getGenderSafe() {
        return gender == null || gender.isBlank() ? "MALE" : gender;
    }
}
