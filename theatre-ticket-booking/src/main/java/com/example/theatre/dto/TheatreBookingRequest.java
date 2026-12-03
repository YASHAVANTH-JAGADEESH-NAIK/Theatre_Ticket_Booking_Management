package com.example.theatre.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Set;

public class TheatreBookingRequest {
    @NotBlank @Size(max = 100)
    private String customerName;
    @NotBlank @Size(max = 100)
    private String movieName;
    @NotNull @FutureOrPresent
    private LocalDate showDate;
    @NotBlank @Pattern(regexp = "^(0[1-9]|1[0-2]):[0-5][0-9]\\s?(AM|PM)$",
            message = "Show time must use format hh:mm AM/PM, for example 07:30 PM")
    private String showTime;
    @NotNull @Min(1) @Max(20)
    private Integer seatsBooked;
    @NotNull @Size(min = 1, max = 20) private Set<@NotBlank @Pattern(regexp = "[A-Z]{1,2}[0-9]{1,2}") String> seatNumbers;
    @NotNull @DecimalMin("0.01") @Digits(integer = 8, fraction = 2)
    private BigDecimal unitPrice;

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getMovieName() { return movieName; }
    public void setMovieName(String movieName) { this.movieName = movieName; }
    public LocalDate getShowDate() { return showDate; }
    public void setShowDate(LocalDate showDate) { this.showDate = showDate; }
    public String getShowTime() { return showTime; }
    public void setShowTime(String showTime) { this.showTime = showTime; }
    public Integer getSeatsBooked() { return seatsBooked; }
    public void setSeatsBooked(Integer seatsBooked) { this.seatsBooked = seatsBooked; }
    public Set<String> getSeatNumbers() { return seatNumbers; }
    public void setSeatNumbers(Set<String> seatNumbers) { this.seatNumbers = seatNumbers; }
    public BigDecimal getUnitPrice() { return unitPrice; }
    public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }
}
