package com.jspiders.airline.repository;

import com.jspiders.airline.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByFrequentFlyerId(String frequentFlyerId);

    Boolean existsByEmail(String email);

    Boolean existsByPhoneNumber(String phoneNumber);

    List<User> findByRole(User.Role role);

    @Query("SELECT u FROM User u WHERE u.enabled = true AND u.role = :role")
    List<User> findActiveUsersByRole(User.Role role);

    @Query("SELECT u FROM User u WHERE u.loyaltyPoints >= :minPoints ORDER BY u.loyaltyPoints DESC")
    List<User> findTopLoyaltyMembers(Integer minPoints);
}
