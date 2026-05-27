package com.exam.flight.service;

import java.util.List;

import com.exam.flight.entity.Flight;

public interface FlightService {

    Flight save(Flight flight);

    Flight findByCode(String code);

    List<Flight> findByRoute(String src, String dest);

    List<Flight> findByCarrier(String carrier);

    List<Flight> findByPriceRange(double min, double max);

    List<Flight> list();

    void delete(String code);

}
