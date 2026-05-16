package com.example.education.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import javax.persistence.*;
import java.util.List;

@Entity
@Table(name = "TEACHER")
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TEACHER_ID")
    private Long id;

    private String name;
    private String specialty;
    private String experience;
    private String email;

    @OneToMany(mappedBy = "teacher", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Cours> coursList;

    public Teacher() {}

    public Teacher(String name, String specialty, String experience, String email) {
        this.name = name;
        this.specialty = specialty;
        this.experience = experience;
        this.email = email;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSpecialty() { return specialty; }
    public void setSpecialty(String specialty) { this.specialty = specialty; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public List<Cours> getCoursList() { return coursList; }
    public void setCoursList(List<Cours> coursList) { this.coursList = coursList; }

    @Override
    public String toString() {
        return "Teacher [id=" + id + ", name=" + name + ", specialty=" + specialty + "]";
    }
}
