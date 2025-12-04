package com.example.healthapp.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {

    Optional<AppUser> findByUsername(String username);

    @Query("select u from AppUser u where lower(u.username) = lower(?1)")
    Optional<AppUser> findByUsernameIgnoreCase(String username);

    @Query("select (count(u) = 0) from AppUser u where lower(u.username) = lower(?1)")
    boolean isUsernameAvailable(String username);

    @Query("select (count(u) = 0) from AppUser u where lower(u.nickname) = lower(?1)")
    boolean isNicknameAvailable(String nickname);
}
