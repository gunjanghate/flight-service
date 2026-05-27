package com.exam.flight;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.exam.flight.entity.Flight;
import com.exam.flight.service.FlightService;

@SpringBootTest
public class FlightApplicationTests {

    @Autowired
    private FlightService service;

    @BeforeEach
    public void setup() {

        Flight flight1 = new Flight(
                "AI101",
                "Air India",
                "Nagpur",
                "Delhi",
                5000
        );

        Flight flight2 = new Flight(
                "IN202",
                "Indigo",
                "Mumbai",
                "Pune",
                3000
        );

        Flight flight3 = new Flight(
                "SP303",
                "SpiceJet",
                "Nagpur",
                "Delhi",
                4500
        );

        service.save(flight1);
        service.save(flight2);
        service.save(flight3);
    }

    @Test
    public void testSaveFlight() {

        Flight flight = new Flight(
                "VI404",
                "Vistara",
                "Delhi",
                "Bangalore",
                7000
        );

        Flight savedFlight = service.save(flight);

        assertEquals("VI404", savedFlight.getCode());

        System.out.println(savedFlight.getCarrier());
    }

    @Test
    public void testFindByCode() {

        Flight flight = service.findByCode("AI101");

        assertNotNull(flight);

        System.out.println(flight.getCarrier());
    }

    @Test
    public void testFindByRoute() {

        List<Flight> flights =
                service.findByRoute("Nagpur", "Delhi");

        assertFalse(flights.isEmpty());

        flights.forEach(f ->
                System.out.println(f.getCode())
        );
    }

    @Test
    public void testFindByCarrier() {

        List<Flight> flights =
                service.findByCarrier("Air India");

        assertFalse(flights.isEmpty());

        flights.forEach(f ->
                System.out.println(f.getCarrier())
        );
    }

    @Test
    public void testFindByPriceRange() {

        List<Flight> flights =
                service.findByPriceRange(2000, 6000);

        assertFalse(flights.isEmpty());

        flights.forEach(f ->
                System.out.println(f.getCost())
        );
    }

    @Test
    public void testListFlights() {

        List<Flight> flights = service.list();

        assertFalse(flights.isEmpty());

        flights.forEach(f ->
                System.out.println(f.getCode())
        );
    }

    @Test
    public void testDeleteFlight() {

        service.delete("SP303");

        Flight flight = service.findByCode("SP303");

        assertEquals(null, flight);

        System.out.println("Flight Deleted");
    }
}