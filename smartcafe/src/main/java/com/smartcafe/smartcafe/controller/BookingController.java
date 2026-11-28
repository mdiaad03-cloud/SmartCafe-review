package com.smartcafe.smartcafe.controller;
import java.time.*;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import com.smartcafe.smartcafe.model.Booking;
import com.smartcafe.smartcafe.model.CafeTable;
import com.smartcafe.smartcafe.service.BookingService;
import lombok.AllArgsConstructor;
@RestController
@RequestMapping("/api/bookings")
@AllArgsConstructor
public class BookingController {
    private final BookingService bookingService;
    @PostMapping("/create/{tableId}")
    public Booking createBooking(@PathVariable Integer tableId, @RequestBody Booking booking){
        return bookingService.createBooking(tableId, booking);
    }
    @GetMapping
    public List<Booking> getAllBookings(){
        return bookingService.getAllBookings();
    }
    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(@PathVariable Integer id){
        return bookingService.cancelBooking(id);
    }
    @GetMapping("/available-tables")
    public List<CafeTable> getAvailableTables(@RequestParam LocalDate date, @RequestParam LocalTime startTime, @RequestParam LocalTime endTime, @RequestParam int partySize){
        return bookingService.getAvailableTables(date, startTime, endTime, partySize);
    }
}
