package com.smartcafe.smartcafe.service;
import java.time.*;
import java.util.*;
import org.springframework.stereotype.Service;
import com.smartcafe.smartcafe.model.Booking;
import com.smartcafe.smartcafe.model.CafeTable;
import com.smartcafe.smartcafe.repository.BookingRepository;
import com.smartcafe.smartcafe.repository.CafeTableRepository;
import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class BookingServiceImpl implements BookingService{
    private final BookingRepository bookingRepository;
    private final CafeTableRepository cafeTableRepository;
    @Override
    public Booking createBooking(Integer tableId, Booking booking){
        CafeTable cafeTable=cafeTableRepository.findById(tableId).orElseThrow(()->new RuntimeException("Table not found"));
        booking.setCafeTable(cafeTable);
        booking.setStatus("CONFIRMED");
        return bookingRepository.save(booking);
    }
    @Override
    public List<Booking> getAllBookings(){
        return bookingRepository.findAll();
    }
    @Override
    public Booking cancelBooking(Integer id){
        Booking booking=bookingRepository.findById(id).orElseThrow(()->new RuntimeException("Booking not found"));
        booking.setStatus("CANCELLED");
        return bookingRepository.save(booking);
    }
    @Override
    public List<CafeTable> getAvailableTables(LocalDate date, LocalTime startTime, LocalTime endTime, int partySize){
        List<CafeTable> allTables=cafeTableRepository.findAll();
        List<Booking> allBookings=bookingRepository.findAll();
        List<CafeTable> available=new ArrayList<>();
        for(CafeTable table:allTables){
            if(table.getSeats()<partySize){
                continue;
            }
            boolean busy=false;
            for(Booking b:allBookings){
                if(b.getCafeTable()!=null && b.getCafeTable().getId().equals(table.getId()) && "CONFIRMED".equals(b.getStatus()) && date.equals(b.getBookingDate())){
                    if(startTime.isBefore(b.getEndTime()) && endTime.isAfter(b.getStartTime())){
                        busy=true;
                        break;
                    }
                }
            }
            if(!busy){
                available.add(table);
            }
        }
        return available;
    }
}
