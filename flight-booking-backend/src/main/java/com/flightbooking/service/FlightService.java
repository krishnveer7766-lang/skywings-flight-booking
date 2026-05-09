package com.flightbooking.service;

import com.flightbooking.dto.FlightDTO;
import com.flightbooking.model.Flight;
import com.flightbooking.repository.FlightRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FlightService {

    private final FlightRepository flightRepository;

    public List<FlightDTO> getAllFlights() {
        return flightRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public FlightDTO getFlightById(Long id) {
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found with id: " + id));
        return toDTO(flight);
    }

    public FlightDTO createFlight(FlightDTO dto) {
        if (flightRepository.existsByFlightNumber(dto.getFlightNumber())) {
            throw new RuntimeException("Flight number already exists: " + dto.getFlightNumber());
        }
        Flight flight = toEntity(dto);
        return toDTO(flightRepository.save(flight));
    }

    public FlightDTO updateFlight(Long id, FlightDTO dto) {
        Flight existing = flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found with id: " + id));
        updateEntity(existing, dto);
        return toDTO(flightRepository.save(existing));
    }

    public void deleteFlight(Long id) {
        if (!flightRepository.existsById(id)) {
            throw new RuntimeException("Flight not found with id: " + id);
        }
        flightRepository.deleteById(id);
    }

    public List<FlightDTO> searchFlights(String origin, String destination,
                                          LocalDateTime fromDate, int seats, String status) {
        return flightRepository.searchFlights(origin, destination, fromDate, seats, status)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public FlightDTO toDTO(Flight flight) {
        long duration = 0;
        if (flight.getDepartureTime() != null && flight.getArrivalTime() != null) {
            duration = ChronoUnit.MINUTES.between(flight.getDepartureTime(), flight.getArrivalTime());
        }
        return FlightDTO.builder()
                .id(flight.getId())
                .flightNumber(flight.getFlightNumber())
                .airline(flight.getAirline())
                .origin(flight.getOrigin())
                .destination(flight.getDestination())
                .departureTime(flight.getDepartureTime())
                .arrivalTime(flight.getArrivalTime())
                .totalSeats(flight.getTotalSeats())
                .availableSeats(flight.getAvailableSeats())
                .price(flight.getPrice())
                .flightClass(flight.getFlightClass())
                .status(flight.getStatus())
                .aircraftType(flight.getAircraftType())
                .terminal(flight.getTerminal())
                .gate(flight.getGate())
                .durationMinutes(duration)
                .build();
    }

    private Flight toEntity(FlightDTO dto) {
        return Flight.builder()
                .flightNumber(dto.getFlightNumber())
                .airline(dto.getAirline())
                .origin(dto.getOrigin())
                .destination(dto.getDestination())
                .departureTime(dto.getDepartureTime())
                .arrivalTime(dto.getArrivalTime())
                .totalSeats(dto.getTotalSeats())
                .availableSeats(dto.getAvailableSeats() != null ? dto.getAvailableSeats() : dto.getTotalSeats())
                .price(dto.getPrice())
                .flightClass(dto.getFlightClass())
                .status(dto.getStatus() != null ? dto.getStatus() : "SCHEDULED")
                .aircraftType(dto.getAircraftType())
                .terminal(dto.getTerminal())
                .gate(dto.getGate())
                .build();
    }

    private void updateEntity(Flight flight, FlightDTO dto) {
        if (dto.getFlightNumber() != null) flight.setFlightNumber(dto.getFlightNumber());
        if (dto.getAirline() != null) flight.setAirline(dto.getAirline());
        if (dto.getOrigin() != null) flight.setOrigin(dto.getOrigin());
        if (dto.getDestination() != null) flight.setDestination(dto.getDestination());
        if (dto.getDepartureTime() != null) flight.setDepartureTime(dto.getDepartureTime());
        if (dto.getArrivalTime() != null) flight.setArrivalTime(dto.getArrivalTime());
        if (dto.getTotalSeats() != null) flight.setTotalSeats(dto.getTotalSeats());
        if (dto.getAvailableSeats() != null) flight.setAvailableSeats(dto.getAvailableSeats());
        if (dto.getPrice() != null) flight.setPrice(dto.getPrice());
        if (dto.getFlightClass() != null) flight.setFlightClass(dto.getFlightClass());
        if (dto.getStatus() != null) flight.setStatus(dto.getStatus());
        if (dto.getAircraftType() != null) flight.setAircraftType(dto.getAircraftType());
        if (dto.getTerminal() != null) flight.setTerminal(dto.getTerminal());
        if (dto.getGate() != null) flight.setGate(dto.getGate());
    }
}
