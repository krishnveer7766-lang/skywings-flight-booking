package com.flightbooking.controller;

import com.flightbooking.dto.DashboardStatsDTO;
import com.flightbooking.model.BookingStatus;
import com.flightbooking.repository.BookingRepository;
import com.flightbooking.repository.FlightRepository;
import com.flightbooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;

    @GetMapping("/dashboard/stats")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        DashboardStatsDTO stats = DashboardStatsDTO.builder()
                .totalFlights(flightRepository.count())
                .totalUsers(userRepository.count())
                .totalBookings(bookingRepository.count())
                .pendingBookings(bookingRepository.countByStatus(BookingStatus.PENDING))
                .approvedBookings(bookingRepository.countByStatus(BookingStatus.APPROVED))
                .rejectedBookings(bookingRepository.countByStatus(BookingStatus.REJECTED))
                .scheduledFlights(flightRepository.findByStatus("SCHEDULED").size())
                .cancelledFlights(flightRepository.findByStatus("CANCELLED").size())
                .build();
        return ResponseEntity.ok(stats);
    }
}
