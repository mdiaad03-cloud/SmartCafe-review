package com.smartcafe.smartcafe.controller;
import org.springframework.web.bind.annotation.*;
import com.smartcafe.smartcafe.model.Order;
import com.smartcafe.smartcafe.repository.OrderRepository;
import lombok.AllArgsConstructor;
@RestController
@RequestMapping("/api/orders")
@AllArgsConstructor
public class OrderPaymentController {
    private final OrderRepository orderRepository;
    @PostMapping("/{orderId}/pay")
    public Order payOrder(@PathVariable Integer orderId, @RequestParam String method){
        Order order=orderRepository.findById(orderId).orElseThrow(()->new RuntimeException("order not found"));
        order.setPaymentStatus("PAID");
        order.setPaymentMethod(method);
        return orderRepository.save(order);
    }
}
