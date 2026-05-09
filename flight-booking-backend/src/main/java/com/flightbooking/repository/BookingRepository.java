package com.flightbooking.repository;

import com.flightbooking.model.Booking;
import com.flightbooking.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByStatus(BookingStatus status);
    Optional<Booking> findByBookingReference(String bookingReference);
    List<Booking> findByFlightId(Long flightId);
    long countByStatus(BookingStatus status);
}
