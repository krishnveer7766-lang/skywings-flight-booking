package com.flightbooking.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class BookingRequest {
    @NotNull
    private Long flightId;

    @NotNull
    @Positive
    private Integer numberOfSeats;

    private String seatNumbers;
    private String specialRequests;
    private String mealPreference;
    private String passengerClass;
}
