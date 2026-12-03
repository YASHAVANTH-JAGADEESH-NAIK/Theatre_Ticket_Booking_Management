package com.example.theatre.controller;

import com.example.theatre.dto.TheatreBookingRequest;
import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.service.TheatreService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/v1/theatre-bookings")
@CrossOrigin
public class TheatreController {
    private final TheatreService service;

    public TheatreController(TheatreService service) { this.service = service; }

    @GetMapping
    public List<TheatreBooking> getAll() { return service.getAll(); }

    @GetMapping("/seats")
    public Set<String> bookedSeats(@RequestParam String movieName, @RequestParam LocalDate showDate,
                                   @RequestParam String showTime,
                                   @RequestParam(required = false) Integer excludeBookingId) {
        return service.bookedSeats(movieName, showDate, showTime, excludeBookingId);
    }

    @GetMapping("/{id}")
    public TheatreBooking getById(@PathVariable Integer id) { return service.getById(id); }

    @PostMapping
    public ResponseEntity<TheatreBooking> create(@Valid @RequestBody TheatreBookingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PutMapping("/{id}")
    public TheatreBooking update(@PathVariable Integer id, @Valid @RequestBody TheatreBookingRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/date")
    public List<TheatreBooking> reportByDate(@RequestParam LocalDate showDate) {
        return service.byDate(showDate);
    }

    @GetMapping("/reports/movie")
    public List<TheatreBooking> reportByMovie(@RequestParam String movieName) {
        return service.byMovie(movieName);
    }

    @GetMapping("/reports/customer")
    public List<TheatreBooking> reportByCustomer(@RequestParam String customerName) {
        return service.byCustomer(customerName);
    }

    @GetMapping("/reports/time")
    public List<TheatreBooking> reportByTime(@RequestParam String showTime) {
        return service.byTime(showTime);
    }
}
