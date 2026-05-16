package com.example.education.servicesImpl;

import com.example.education.models.Teacher;
import com.example.education.respositories.TeacherRepository;
import com.example.education.services.TeacherService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeacherServiceImpl implements TeacherService {

    private final TeacherRepository teacherRepository;

    public TeacherServiceImpl(TeacherRepository teacherRepository) {
        this.teacherRepository = teacherRepository;
    }

    @Override
    public Teacher addTeacher(Teacher t) {
        return teacherRepository.save(t);
    }

    @Override
    public Teacher editTeacher(Teacher t) {
        return teacherRepository.save(t);
    }

    @Override
    public Teacher getTeacherById(Long id) {
        Optional<Teacher> teacher = teacherRepository.findById(id);
        return teacher.orElse(null);
    }

    @Override
    public void deleteTeacherById(Long id) {
        teacherRepository.deleteById(id);
    }

    @Override
    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }

    @Override
    public List<Teacher> findByName(String name) {
        return teacherRepository.findByNameContainingIgnoreCase(name);
    }

    @Override
    public List<Teacher> findBySpecialty(String specialty) {
        return teacherRepository.findBySpecialtyContainingIgnoreCase(specialty);
    }
}
