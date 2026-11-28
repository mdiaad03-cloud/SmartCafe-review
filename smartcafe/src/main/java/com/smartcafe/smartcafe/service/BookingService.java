package com.smartcafe.smartcafe.service;
import java.time.*;
import java.util.*;
import com.smartcafe.smartcafe.model.Booking;
import com.smartcafe.smartcafe.model.CafeTable;
public interface BookingService {
    Booking createBooking(Integer tableId, Booking booking);
    List<Booking> getAllBookings();
    Booking cancelBooking(Integer id);
    List<CafeTable> getAvailableTables(LocalDate date, LocalTime startTime, LocalTime endTime, int partySize);
}
