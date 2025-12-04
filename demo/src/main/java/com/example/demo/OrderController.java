package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    // Create new order
    @PostMapping("/add")
    public OrderModel addOrder(@RequestBody OrderModel order) {
        return orderRepository.save(order);
    }

    // Get all orders
    @GetMapping("/all")
    public List<OrderModel> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get order by ID
    @GetMapping("/{id}")
    public OrderModel getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id).orElse(null);
    }

    // Delete order by ID
    @DeleteMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Long id) {
        orderRepository.deleteById(id);
        return "Order with ID " + id + " deleted successfully!";
    }
}