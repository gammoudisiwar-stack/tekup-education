package com.example.education.controllers;

import com.example.education.models.Teacher;
import com.example.education.services.TeacherService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RequestMapping("api/teacher")
@RestController
public class TeacherControllers {

    private final TeacherService teacherService;

    public TeacherControllers(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    @PostMapping
    public Teacher addTeacher(@RequestBody Teacher t) {
        return teacherService.addTeacher(t);
    }

    @GetMapping("/{id}")
    public Teacher getTeacherById(@PathVariable Long id) {
        return teacherService.getTeacherById(id);
    }

    @PutMapping("/{id}")
    public Teacher editTeacher(@PathVariable Long id, @RequestBody Teacher t) {
        t.setId(id);
        return teacherService.editTeacher(t);
    }

    @DeleteMapping("/{id}")
    public void deleteTeacherById(@PathVariable Long id) {
        teacherService.deleteTeacherById(id);
    }

    @GetMapping
    public List<Teacher> getAllTeachers() {
        return teacherService.getAllTeachers();
    }

    @GetMapping("/search/name")
    public List<Teacher> findByName(@RequestParam String name) {
        return teacherService.findByName(name);
    }

    @GetMapping("/search/specialty")
    public List<Teacher> findBySpecialty(@RequestParam String specialty) {
        return teacherService.findBySpecialty(specialty);
    }
}
