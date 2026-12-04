package com.example.theatre.repository;

import com.example.theatre.entity.TheatreBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface TheatreRepository extends JpaRepository<TheatreBooking, Integer> {
    List<TheatreBooking> findByShowDate(LocalDate showDate);
    List<TheatreBooking> findByMovieNameIgnoreCaseAndShowDateAndShowTimeIgnoreCase(String movieName, LocalDate showDate, String showTime);
    List<TheatreBooking> findByMovieNameContainingIgnoreCase(String movieName);
    List<TheatreBooking> findByCustomerNameContainingIgnoreCase(String customerName);
    List<TheatreBooking> findByShowTimeContainingIgnoreCase(String showTime);
}
