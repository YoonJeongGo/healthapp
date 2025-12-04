package com.example.healthapp.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // 아이디(로그인용) 중복 체크
    boolean existsByUsername(String username);

    // 닉네임 중복 체크
    boolean existsByNickname(String nickname);

    // 로그인/프로필 조회용
    Optional<User> findByUsername(String username);
}