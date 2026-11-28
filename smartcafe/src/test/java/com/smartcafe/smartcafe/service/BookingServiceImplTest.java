package com.smartcafe.smartcafe.service;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import java.time.*;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import com.smartcafe.smartcafe.model.Booking;
import com.smartcafe.smartcafe.model.CafeTable;
import com.smartcafe.smartcafe.repository.BookingRepository;
import com.smartcafe.smartcafe.repository.CafeTableRepository;
@ExtendWith(MockitoExtension.class)
public class BookingServiceImplTest {
    @Mock
    private BookingRepository bookingRepository;
    @Mock
    private CafeTableRepository cafeTableRepository;
    @InjectMocks
    private BookingServiceImpl bookingService;
    @Test
    void createBooking_setsTableAndConfirmedStatus(){
        CafeTable table=new CafeTable();
        table.setId(1);
        table.setNumber(4);
        Booking booking=new Booking();
        booking.setCustomerName("Mohamed");
        when(cafeTableRepository.findById(1)).thenReturn(Optional.of(table));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(inv->inv.getArgument(0));
        Booking result=bookingService.createBooking(1, booking);
        assertEquals("CONFIRMED", result.getStatus());
        assertEquals(table, result.getCafeTable());
        verify(bookingRepository).save(booking);
    }
    @Test
    void cancelBooking_setsCancelledStatus(){
        Booking booking=new Booking();
        booking.setId(2);
        booking.setStatus("CONFIRMED");
        when(bookingRepository.findById(2)).thenReturn(Optional.of(booking));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(inv->inv.getArgument(0));
        Booking result=bookingService.cancelBooking(2);
        assertEquals("CANCELLED", result.getStatus());
    }
    @Test
    void getAvailableTables_excludesBusyAndSmallTables(){
        CafeTable t1=new CafeTable();
        t1.setId(1);
        t1.setSeats(2);
        CafeTable t2=new CafeTable();
        t2.setId(2);
        t2.setSeats(4);
        CafeTable t3=new CafeTable();
        t3.setId(3);
        t3.setSeats(4);
        Booking busy=new Booking();
        busy.setCafeTable(t2);
        busy.setStatus("CONFIRMED");
        busy.setBookingDate(LocalDate.of(2026, 11, 28));
        busy.setStartTime(LocalTime.of(18, 0));
        busy.setEndTime(LocalTime.of(20, 0));
        when(cafeTableRepository.findAll()).thenReturn(List.of(t1, t2, t3));
        when(bookingRepository.findAll()).thenReturn(List.of(busy));
        List<CafeTable> free=bookingService.getAvailableTables(LocalDate.of(2026, 11, 28), LocalTime.of(19, 0), LocalTime.of(21, 0), 3);
        assertEquals(1, free.size());
        assertEquals(3, free.get(0).getId());
    }
}
