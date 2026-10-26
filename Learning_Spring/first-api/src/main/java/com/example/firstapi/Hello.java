package com.example.firstapi;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:63342")
public class Hello {
    @GetMapping("/hello")
    public String hello(){
        return "Hello KhushGopi!";
    }

    @GetMapping("/Khushleen")
    public Student getStudent(){
        return new Student("Khushleen",19);
    }
}
