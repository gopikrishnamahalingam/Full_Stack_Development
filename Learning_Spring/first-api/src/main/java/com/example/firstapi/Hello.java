package com.example.firstapi;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:63342")
public class Hello {
    @GetMapping("/hello")
    public String hello(){
        return "Hello KhushGopi!";
    }

    StudentService service;
    Hello(StudentService service){
        this.service = service;
    }
    @GetMapping("/Khushleen")
    public Student getStudent(){
        return service.getStudent();
    }

    @GetMapping("/students/{id}")
    public Student getStudent(@PathVariable int id){return service.getStudent(id);}
}
