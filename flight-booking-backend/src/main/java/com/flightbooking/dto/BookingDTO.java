package com.flightbooking.dto;

import com.flightbooking.model.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookingDTO {
    private Long id;
    private String bookingReference;
    private Long userId;
    private String passengerName;
    private String passengerEmail;
    private String passengerPhone;
    private String passportNumber;
    private Long flightId;
    private String flightNumber;
    private String airline;
    private String origin;
    private String destination;
    private LocalDateTime departureTime;
    private LocalDateTime arrivalTime;
    private Integer numberOfSeats;
    private BigDecimal totalAmount;
    private BookingStatus status;
    private String seatNumbers;
    private String specialRequests;
    private String mealPreference;
    private LocalDateTime bookingDate;
    private LocalDateTime approvedAt;
    private String approvedByName;
    private String adminRemarks;
    private String passengerClass;
}
