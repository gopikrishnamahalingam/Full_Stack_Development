package com.example.firstapi;

import org.springframework.stereotype.Service;

@Service
public class StudentService {
    public Student getStudent(){
        return new Student("Khushleen",19);
    }
    public Student getStudent(int id){
        switch (id){
            case 1 -> {
                return new Student("Khushleen",19);
            }
            case 2 -> {
                return new Student("Amrit", 19);
            }
            case 3 -> {
                return new Student("Alice",6);
            }
        }
        return new Student(null,0);
    }
}
