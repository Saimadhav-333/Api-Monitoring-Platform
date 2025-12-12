package com.example.orders.controller;



import com.example.orders.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/create")
    public String create() throws InterruptedException {
        Thread.sleep(150);  // simulate latency
        return orderService.createOrder();
    }

    @GetMapping("/fail")
    public String fail() {
        throw new RuntimeException("Simulated error");
    }
}

