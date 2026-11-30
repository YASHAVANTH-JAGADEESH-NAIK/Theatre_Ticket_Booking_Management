package com.example.theatre.service;

import com.example.theatre.dto.TheatreBookingRequest;
import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.exception.ResourceNotFoundException;
import com.example.theatre.repository.TheatreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class TheatreService {
    private final TheatreRepository repository;

    public TheatreService(TheatreRepository repository) { this.repository = repository; }

    public List<TheatreBooking> getAll() { return repository.findAll(); }

    public TheatreBooking getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
    }

    public TheatreBooking create(TheatreBookingRequest request) {
        TheatreBooking booking = new TheatreBooking();
        applyRequest(booking, request);
        return repository.save(booking);
    }

    public TheatreBooking update(Integer id, TheatreBookingRequest request) {
        TheatreBooking booking = getById(id);
        applyRequest(booking, request);
        return repository.save(booking);
    }

    public void delete(Integer id) {
        TheatreBooking booking = getById(id);
        repository.delete(booking);
    }

    @Transactional(readOnly = true)
    public List<TheatreBooking> byDate(LocalDate date) { return repository.findByShowDate(date); }

    @Transactional(readOnly = true)
    public List<TheatreBooking> byMovie(String movie) {
        return repository.findByMovieNameContainingIgnoreCase(movie);
    }

    @Transactional(readOnly = true)
    public List<TheatreBooking> byCustomer(String customer) {
        return repository.findByCustomerNameContainingIgnoreCase(customer);
    }

    private void applyRequest(TheatreBooking booking, TheatreBookingRequest request) {
        booking.setCustomerName(request.getCustomerName().trim());
        booking.setMovieName(request.getMovieName().trim());
        booking.setShowDate(request.getShowDate());
        booking.setShowTime(request.getShowTime().trim().toUpperCase());
        booking.setSeatsBooked(request.getSeatsBooked());
        booking.setUnitPrice(request.getUnitPrice());
        booking.setTotalAmount(request.getUnitPrice().multiply(BigDecimal.valueOf(request.getSeatsBooked())));
    }
}
