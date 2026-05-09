package com.flightbooking.config;

import com.flightbooking.model.Flight;
import com.flightbooking.model.Role;
import com.flightbooking.model.User;
import com.flightbooking.repository.FlightRepository;
import com.flightbooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements ApplicationRunner {

    private final UserRepository userRepository;
    private final FlightRepository flightRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(ApplicationArguments args) throws Exception {
        seedUsers();
        seedFlights();
        log.info("✅ Data seeding completed!");
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        // Admin user
        User admin = User.builder()
                .firstName("Admin")
                .lastName("SkyWings")
                .email("admin@skywings.com")
                .password(passwordEncoder.encode("admin123"))
                .phone("+91-9876543210")
                .passportNumber("ADMIN001")
                .role(Role.ROLE_ADMIN)
                .enabled(true)
                .build();
        userRepository.save(admin);

        // Sample passengers
        User user1 = User.builder()
                .firstName("Rajesh")
                .lastName("Kumar")
                .email("rajesh@example.com")
                .password(passwordEncoder.encode("user123"))
                .phone("+91-9876543211")
                .passportNumber("IND123456")
                .role(Role.ROLE_USER)
                .enabled(true)
                .build();
        userRepository.save(user1);

        User user2 = User.builder()
                .firstName("Priya")
                .lastName("Sharma")
                .email("priya@example.com")
                .password(passwordEncoder.encode("user123"))
                .phone("+91-9876543212")
                .passportNumber("IND654321")
                .role(Role.ROLE_USER)
                .enabled(true)
                .build();
        userRepository.save(user2);

        log.info("✅ Users seeded: admin@skywings.com / admin123, rajesh@example.com / user123");
    }

    private void seedFlights() {
        if (flightRepository.count() > 0) return;

        LocalDateTime now = LocalDateTime.now();

        Flight[] flights = {
            Flight.builder()
                .flightNumber("SW101")
                .airline("SkyWings Airlines")
                .origin("Mumbai (BOM)")
                .destination("Delhi (DEL)")
                .departureTime(now.plusDays(2).withHour(6).withMinute(0))
                .arrivalTime(now.plusDays(2).withHour(8).withMinute(10))
                .totalSeats(180)
                .availableSeats(145)
                .price(new BigDecimal("4500.00"))
                .flightClass("ECONOMY")
                .status("SCHEDULED")
                .aircraftType("Boeing 737")
                .terminal("T2")
                .gate("G12")
                .build(),

            Flight.builder()
                .flightNumber("SW202")
                .airline("SkyWings Airlines")
                .origin("Delhi (DEL)")
                .destination("Bangalore (BLR)")
                .departureTime(now.plusDays(3).withHour(9).withMinute(30))
                .arrivalTime(now.plusDays(3).withHour(12).withMinute(0))
                .totalSeats(200)
                .availableSeats(87)
                .price(new BigDecimal("5200.00"))
                .flightClass("ECONOMY")
                .status("SCHEDULED")
                .aircraftType("Airbus A320")
                .terminal("T1")
                .gate("G5")
                .build(),

            Flight.builder()
                .flightNumber("SW303")
                .airline("SkyWings Airlines")
                .origin("Bangalore (BLR)")
                .destination("Chennai (MAA)")
                .departureTime(now.plusDays(1).withHour(14).withMinute(15))
                .arrivalTime(now.plusDays(1).withHour(15).withMinute(30))
                .totalSeats(150)
                .availableSeats(120)
                .price(new BigDecimal("2800.00"))
                .flightClass("ECONOMY")
                .status("SCHEDULED")
                .aircraftType("ATR 72")
                .terminal("T1")
                .gate("G8")
                .build(),

            Flight.builder()
                .flightNumber("SW404")
                .airline("SkyWings Premium")
                .origin("Mumbai (BOM)")
                .destination("London (LHR)")
                .departureTime(now.plusDays(5).withHour(23).withMinute(45))
                .arrivalTime(now.plusDays(6).withHour(5).withMinute(30))
                .totalSeats(280)
                .availableSeats(210)
                .price(new BigDecimal("45000.00"))
                .flightClass("BUSINESS")
                .status("SCHEDULED")
                .aircraftType("Boeing 777")
                .terminal("T2")
                .gate("G22")
                .build(),

            Flight.builder()
                .flightNumber("SW505")
                .airline("SkyWings Airlines")
                .origin("Kolkata (CCU)")
                .destination("Hyderabad (HYD)")
                .departureTime(now.plusDays(4).withHour(7).withMinute(0))
                .arrivalTime(now.plusDays(4).withHour(9).withMinute(45))
                .totalSeats(160)
                .availableSeats(160)
                .price(new BigDecimal("3800.00"))
                .flightClass("ECONOMY")
                .status("SCHEDULED")
                .aircraftType("Airbus A319")
                .terminal("T1")
                .gate("G3")
                .build(),

            Flight.builder()
                .flightNumber("SW606")
                .airline("SkyWings Premium")
                .origin("Delhi (DEL)")
                .destination("Dubai (DXB)")
                .departureTime(now.plusDays(7).withHour(15).withMinute(20))
                .arrivalTime(now.plusDays(7).withHour(18).withMinute(0))
                .totalSeats(250)
                .availableSeats(190)
                .price(new BigDecimal("22000.00"))
                .flightClass("FIRST")
                .status("SCHEDULED")
                .aircraftType("Boeing 787 Dreamliner")
                .terminal("T3")
                .gate("G31")
                .build(),

            Flight.builder()
                .flightNumber("SW707")
                .airline("SkyWings Airlines")
                .origin("Chennai (MAA)")
                .destination("Pune (PNQ)")
                .departureTime(now.plusDays(2).withHour(11).withMinute(30))
                .arrivalTime(now.plusDays(2).withHour(13).withMinute(20))
                .totalSeats(140)
                .availableSeats(95)
                .price(new BigDecimal("3200.00"))
                .flightClass("ECONOMY")
                .status("SCHEDULED")
                .aircraftType("ATR 72")
                .terminal("T1")
                .gate("G7")
                .build(),

            Flight.builder()
                .flightNumber("SW808")
                .airline("SkyWings Premium")
                .origin("Mumbai (BOM)")
                .destination("Singapore (SIN)")
                .departureTime(now.plusDays(10).withHour(1).withMinute(15))
                .arrivalTime(now.plusDays(10).withHour(8).withMinute(30))
                .totalSeats(300)
                .availableSeats(256)
                .price(new BigDecimal("38000.00"))
                .flightClass("BUSINESS")
                .status("SCHEDULED")
                .aircraftType("Airbus A380")
                .terminal("T2")
                .gate("G18")
                .build()
        };

        for (Flight flight : flights) {
            flightRepository.save(flight);
        }

        log.info("✅ {} flights seeded!", flights.length);
    }
}
