package com.tripplanner.controller;

import com.tripplanner.service.ItineraryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;

import java.util.Map;

@Controller
@RequestMapping("/api/itinerary")
public class ItineraryController {

    @Autowired
    private ItineraryService itineraryService;

    @PostMapping("/generate")
    public String generate(
            @RequestParam String city,
            @RequestParam List<String> category,
            @RequestParam String pace,
            @RequestParam String start,
            @RequestParam String end,
            @RequestParam String budget,
            @RequestParam String travelMode,
            HttpSession session) {

        Map<String, Object> result =
                itineraryService.buildFinalItinerary(
                        city,
                        String.join(",", category),
                        pace,
                        start,
                        end,
                        budget,
                        travelMode
                );

        session.setAttribute("generatedItinerary", result);

        return "redirect:/results.html";
    }
}


    @ResponseBody
    @PostMapping("/save")
    public void saveTrip(@RequestBody SaveItineraryRequest request) {
        itineraryService.saveItinerary(
            request.getTripName(),
            request.getItineraryJson()
        );
    }

    @ResponseBody
    @GetMapping("/my-trips")
    public List<ItineraryResponse> getMyTrips(Authentication authentication) {

        return itineraryService.getTripsForUser(authentication.getName())
                .stream()
                .map(i -> new ItineraryResponse(
                        i.getId(),
                        i.getTripName(),
                        i.getGeneratedPlan()
                ))
                .collect(java.util.stream.Collectors.toList());

    }
    
    @ResponseBody
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteTrip(@PathVariable Long id) {
        itineraryService.deleteTrip(id);
        return ResponseEntity.ok().build();
    }





}
