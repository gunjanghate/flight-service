package com.exam.flight.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.exam.flight.entity.Flight;
import com.exam.flight.exception.FlightNotFoundException;
import com.exam.flight.repository.FlightRepository;

import java.util.List;

@Service
public class FlightServiceImpl implements FlightService {

    @Autowired
    private FlightRepository repository;

    @Override
    public Flight save(Flight flight) {
        return repository.save(flight);
    }

    @Override
    public Flight findByCode(String code) {
        return repository.findById(code).orElseThrow(() ->
        new FlightNotFoundException(
                "Flight Not Found With Code : " + code
        ));
    }

    @Override
    public List<Flight> findByRoute(String src, String dest) {
        return repository.findBySourceAndDestination(src, dest);
    }

    @Override
    public List<Flight> findByCarrier(String carrier) {
        return repository.findByCarrier(carrier);
    }

    @Override
    public List<Flight> findByPriceRange(double min, double max) {
        return repository.findByCostBetween(min, max);
    }

    @Override
    public List<Flight> list() {
        return repository.findAll();
    }

    @Override
    public void delete(String code) {
        repository.deleteById(code);
    }
}
