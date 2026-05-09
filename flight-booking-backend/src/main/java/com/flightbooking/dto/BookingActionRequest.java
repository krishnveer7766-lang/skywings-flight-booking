package com.flightbooking.dto;

import lombok.Data;

@Data
public class BookingActionRequest {
    private String action; // APPROVED, REJECTED
    private String adminRemarks;
}
