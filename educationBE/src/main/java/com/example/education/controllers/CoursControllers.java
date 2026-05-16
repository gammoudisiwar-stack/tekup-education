package com.example.education.controllers;

import com.example.education.models.Cours;
import com.example.education.services.CoursService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RequestMapping("api/cours")
@RestController
public class CoursControllers {

    private final CoursService coursService;

    public CoursControllers(CoursService coursService) {
        this.coursService = coursService;
    }

    @PostMapping
    public Cours addCours(@RequestBody Cours c) {
        return coursService.addCours(c);
    }

    @GetMapping("/{id}")
    public Cours getCoursById(@PathVariable Long id) {
        return coursService.getCoursById(id);
    }

    @PutMapping("/{id}")
    public Cours editCours(@PathVariable Long id, @RequestBody Cours c) {
        c.setId(id);
        return coursService.editCours(c);
    }

    @DeleteMapping("/{id}")
    public void deleteCoursById(@PathVariable Long id) {
        coursService.deleteCoursById(id);
    }

    @GetMapping
    public List<Cours> getAllCourses() {
        return coursService.getAllCourses();
    }

    @GetMapping("/search/title")
    public List<Cours> findByTitle(@RequestParam String title) {
        return coursService.findByTitle(title);
    }

    @GetMapping("/search/teacher")
    public List<Cours> findByTeacher(@RequestParam Long teacherId) {
        return coursService.findByTeacher(teacherId);
    }
}
