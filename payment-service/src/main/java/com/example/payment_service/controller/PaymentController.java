package com.example.payment_service.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    @GetMapping("/success")
    public String success() throws InterruptedException {
        Thread.sleep(120); // simulate latency
        return "Payment successful";
    }

    @GetMapping("/slow")
    public String slow() throws InterruptedException {
        Thread.sleep(900); // should trigger slow alert
        return "Slow payment response";
    }

    @GetMapping("/fail")
    public String fail() {
        throw new RuntimeException("Payment failed");
    }
}
