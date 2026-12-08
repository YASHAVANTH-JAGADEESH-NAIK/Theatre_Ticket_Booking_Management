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
import java.util.Set;
import java.util.LinkedHashSet;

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
        validateSeats(request, null);
        applyRequest(booking, request);
        return repository.save(booking);
    }

    public TheatreBooking update(Integer id, TheatreBookingRequest request) {
        TheatreBooking booking = getById(id);
        validateSeats(request, id);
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

    @Transactional(readOnly = true)
    public List<TheatreBooking> byTime(String showTime) {
        return repository.findByShowTimeContainingIgnoreCase(showTime);
    }

    @Transactional(readOnly = true)
    public Set<String> bookedSeats(String movie, LocalDate date, String time, Integer excludeBookingId) {
        Set<String> seats = new LinkedHashSet<>();
        for (TheatreBooking booking : repository.findByMovieNameIgnoreCaseAndShowDateAndShowTimeIgnoreCase(movie, date, time)) {
            if (excludeBookingId == null || !excludeBookingId.equals(booking.getBookingId())) seats.addAll(booking.getSeatNumbers());
        }
        return seats;
    }

    private void validateSeats(TheatreBookingRequest request, Integer excludeBookingId) {
        if (request.getSeatNumbers() == null || request.getSeatNumbers().size() != request.getSeatsBooked())
            throw new IllegalArgumentException("Please select exactly " + request.getSeatsBooked() + " seats.");

        // Each booking uses one section price: A-C = front, D-F = middle, G-H = balcony.
        Set<Integer> expectedPrices = new LinkedHashSet<>();
        for (String seat : request.getSeatNumbers()) {
            char row = seat.charAt(0);
            int price = row >= 'A' && row <= 'C' ? 150
                    : row >= 'D' && row <= 'F' ? 200
                    : row >= 'G' && row <= 'H' ? 250 : -1;
            if (price < 0) throw new IllegalArgumentException("Invalid seat row: " + seat);
            expectedPrices.add(price);
        }
        if (expectedPrices.size() != 1)
            throw new IllegalArgumentException("Please select seats from one section only (Front, Middle or Balcony).");
        if (request.getUnitPrice() == null || request.getUnitPrice().compareTo(BigDecimal.valueOf(expectedPrices.iterator().next())) != 0)
            throw new IllegalArgumentException("Ticket price does not match the selected seat section.");
        Set<String> booked = bookedSeats(request.getMovieName(), request.getShowDate(), request.getShowTime(), excludeBookingId);
        Set<String> conflicts = new LinkedHashSet<>(request.getSeatNumbers());
        conflicts.retainAll(booked);
        if (!conflicts.isEmpty()) throw new IllegalArgumentException("These seats are already booked: " + String.join(", ", conflicts));
    }

    private void applyRequest(TheatreBooking booking, TheatreBookingRequest request) {
        booking.setCustomerName(request.getCustomerName().trim());
        booking.setMovieName(request.getMovieName().trim());
        booking.setShowDate(request.getShowDate());
        booking.setShowTime(request.getShowTime().trim().toUpperCase());
        booking.setSeatsBooked(request.getSeatsBooked());
        booking.setSeatNumbers(request.getSeatNumbers());
        booking.setUnitPrice(request.getUnitPrice());
        booking.setTotalAmount(request.getUnitPrice().multiply(BigDecimal.valueOf(request.getSeatsBooked())));
    }
}
