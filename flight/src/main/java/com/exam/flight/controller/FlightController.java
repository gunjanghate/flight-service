package com.exam.flight.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.exam.flight.entity.Flight;
import com.exam.flight.service.FlightService;

import java.util.List;

@RestController
@RequestMapping("/flights")
@CrossOrigin("*")
public class FlightController {

    @Autowired
    private FlightService service;

    @PostMapping
    public Flight save(@RequestBody Flight flight) {
        return service.save(flight);
    }

    @GetMapping("/{code}")
    public Flight findByCode(@PathVariable String code) {
        return service.findByCode(code);
    }

    @GetMapping("/route")
    public List<Flight> findByRoute(
            @RequestParam String source,
            @RequestParam String destination) {

        return service.findByRoute(source, destination);
    }

    @GetMapping("/carrier/{carrier}")
    public List<Flight> findByCarrier(@PathVariable String carrier) {
        return service.findByCarrier(carrier);
    }

    @GetMapping("/price")
    public List<Flight> findByPriceRange(
            @RequestParam double min,
            @RequestParam double max) {

        return service.findByPriceRange(min, max);
    }

    @GetMapping
    public List<Flight> list() {
        return service.list();
    }

    @DeleteMapping("/{code}")
    public String delete(@PathVariable String code) {

        service.delete(code);

        return "Flight Deleted Successfully";
    }
}