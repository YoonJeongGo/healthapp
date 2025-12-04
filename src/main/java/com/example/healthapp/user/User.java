package com.example.healthapp.user;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "app_user",
        indexes = {
                @Index(name = "idx_user_username", columnList = "username", unique = true),
                @Index(name = "idx_user_nickname", columnList = "nickname")
        }
)
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 기본 정보
    private String name;
    private String nickname;

    @Column(nullable = false, unique = true)
    private String username;

    // 데모/레거시 호환: 해시 없을 수 있음
    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    private Gender gender = Gender.MALE;

    private LocalDate birth;
    private Integer height;
    private Integer weight;

    // 동기부여 목록 (간단한 문자열 컬렉션)
    @ElementCollection
    @CollectionTable(name = "user_motivation", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "motivation")
    private List<String> motivations = new ArrayList<>();

    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.gender == null) this.gender = Gender.MALE;
        if (this.motivations == null) this.motivations = new ArrayList<>();
    }

    // --- getters ---
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getNickname() { return nickname; }
    public String getUsername() { return username; }
    public String getPassword() { return password; }
    public Gender getGender() { return gender; }
    public LocalDate getBirth() { return birth; }
    public Integer getHeight() { return height; }
    public Integer getWeight() { return weight; }
    public List<String> getMotivations() { return motivations; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // --- setters ---
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setNickname(String nickname) { this.nickname = nickname; }
    public void setUsername(String username) { this.username = username; }
    public void setPassword(String password) { this.password = password; }
    public void setGender(Gender gender) { this.gender = gender; }
    public void setBirth(LocalDate birth) { this.birth = birth; }
    public void setHeight(Integer height) { this.height = height; }
    public void setWeight(Integer weight) { this.weight = weight; }
    public void setMotivations(List<String> motivations) { this.motivations = motivations; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
