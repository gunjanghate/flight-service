package com.exam.flight.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.exam.flight.entity.Flight;

import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, String> {

    List<Flight> findBySourceAndDestination(String source, String destination);

    List<Flight> findByCarrier(String carrier);
    List<Flight> findByCostBetween(double min, double max);

}