package com.flightbooking.service;

import com.flightbooking.dto.BookingActionRequest;
import com.flightbooking.dto.BookingDTO;
import com.flightbooking.dto.BookingRequest;
import com.flightbooking.model.*;
import com.flightbooking.repository.BookingRepository;
import com.flightbooking.repository.FlightRepository;
import com.flightbooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;

    @Transactional
    public BookingDTO createBooking(BookingRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Flight flight = flightRepository.findById(request.getFlightId())
                .orElseThrow(() -> new RuntimeException("Flight not found with id: " + request.getFlightId()));

        if (!"SCHEDULED".equals(flight.getStatus())) {
            throw new RuntimeException("Flight is not available for booking. Status: " + flight.getStatus());
        }

        if (flight.getAvailableSeats() < request.getNumberOfSeats()) {
            throw new RuntimeException("Not enough available seats. Available: " + flight.getAvailableSeats());
        }

        BigDecimal totalAmount = flight.getPrice().multiply(BigDecimal.valueOf(request.getNumberOfSeats()));

        Booking booking = Booking.builder()
                .user(user)
                .flight(flight)
                .numberOfSeats(request.getNumberOfSeats())
                .totalAmount(totalAmount)
                .status(BookingStatus.PENDING)
                .seatNumbers(request.getSeatNumbers())
                .specialRequests(request.getSpecialRequests())
                .mealPreference(request.getMealPreference())
                .passengerClass(request.getPassengerClass() != null ? request.getPassengerClass() : "ECONOMY")
                .build();

        // Reserve seats temporarily
        flight.setAvailableSeats(flight.getAvailableSeats() - request.getNumberOfSeats());
        flightRepository.save(flight);

        return toDTO(bookingRepository.save(booking));
    }

    public List<BookingDTO> getUserBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookingRepository.findByUserId(user.getId()).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public BookingDTO getBookingById(Long id, String userEmail) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        return toDTO(booking);
    }

    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<BookingDTO> getBookingsByStatus(BookingStatus status) {
        return bookingRepository.findByStatus(status).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public BookingDTO processBookingAction(Long bookingId, BookingActionRequest actionRequest, String adminEmail) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + bookingId));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new RuntimeException("Booking is not in PENDING status. Current status: " + booking.getStatus());
        }

        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        BookingStatus newStatus = BookingStatus.valueOf(actionRequest.getAction());
        booking.setStatus(newStatus);
        booking.setApprovedAt(LocalDateTime.now());
        booking.setApprovedBy(admin);
        booking.setAdminRemarks(actionRequest.getAdminRemarks());

        // If rejected, restore the seats
        if (newStatus == BookingStatus.REJECTED) {
            Flight flight = booking.getFlight();
            flight.setAvailableSeats(flight.getAvailableSeats() + booking.getNumberOfSeats());
            flightRepository.save(flight);
        }

        return toDTO(bookingRepository.save(booking));
    }

    @Transactional
    public BookingDTO cancelBooking(Long bookingId, String userEmail) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + bookingId));

        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new RuntimeException("Unauthorized to cancel this booking");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new RuntimeException("Booking is already cancelled");
        }

        // Restore seats if not already rejected
        if (booking.getStatus() != BookingStatus.REJECTED) {
            Flight flight = booking.getFlight();
            flight.setAvailableSeats(flight.getAvailableSeats() + booking.getNumberOfSeats());
            flightRepository.save(flight);
        }

        booking.setStatus(BookingStatus.CANCELLED);
        return toDTO(bookingRepository.save(booking));
    }

    public BookingDTO toDTO(Booking booking) {
        return BookingDTO.builder()
                .id(booking.getId())
                .bookingReference(booking.getBookingReference())
                .userId(booking.getUser().getId())
                .passengerName(booking.getUser().getFullName())
                .passengerEmail(booking.getUser().getEmail())
                .passengerPhone(booking.getUser().getPhone())
                .passportNumber(booking.getUser().getPassportNumber())
                .flightId(booking.getFlight().getId())
                .flightNumber(booking.getFlight().getFlightNumber())
                .airline(booking.getFlight().getAirline())
                .origin(booking.getFlight().getOrigin())
                .destination(booking.getFlight().getDestination())
                .departureTime(booking.getFlight().getDepartureTime())
                .arrivalTime(booking.getFlight().getArrivalTime())
                .numberOfSeats(booking.getNumberOfSeats())
                .totalAmount(booking.getTotalAmount())
                .status(booking.getStatus())
                .seatNumbers(booking.getSeatNumbers())
                .specialRequests(booking.getSpecialRequests())
                .mealPreference(booking.getMealPreference())
                .bookingDate(booking.getBookingDate())
                .approvedAt(booking.getApprovedAt())
                .approvedByName(booking.getApprovedBy() != null ? booking.getApprovedBy().getFullName() : null)
                .adminRemarks(booking.getAdminRemarks())
                .passengerClass(booking.getPassengerClass())
                .build();
    }
}
