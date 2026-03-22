package com.jspiders.airline.repository;

import com.jspiders.airline.entity.Aircraft;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AircraftRepository extends JpaRepository<Aircraft, Long> {

    Optional<Aircraft> findByRegistrationNumber(String registrationNumber);

    List<Aircraft> findByStatus(Aircraft.AircraftStatus status);

    List<Aircraft> findByModel(String model);

    List<Aircraft> findByManufacturer(String manufacturer);

    @Query("SELECT a FROM Aircraft a WHERE a.status = 'ACTIVE' AND a.totalSeats >= :minSeats")
    List<Aircraft> findAvailableAircraftWithMinSeats(Integer minSeats);

    @Query("SELECT a FROM Aircraft a WHERE a.nextMaintenanceDate <= :date")
    List<Aircraft> findAircraftNeedingMaintenance(LocalDateTime date);

    @Query("SELECT DISTINCT a.manufacturer FROM Aircraft a ORDER BY a.manufacturer")
    List<String> findAllManufacturers();

    @Query("SELECT DISTINCT a.model FROM Aircraft a WHERE a.manufacturer = :manufacturer")
    List<String> findModelsByManufacturer(String manufacturer);
}
