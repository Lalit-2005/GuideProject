package com.example.project.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "employees")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;

    @Column(unique = true)
    private String empCode;
    private String gender;
    private String location;
    private String department;
    private String dob;       // ISO date string e.g. "2000-01-01"
    private String startDate; // ISO date string
    private String employmentStatus;
    private String email;
    private String jobTitle;
}
