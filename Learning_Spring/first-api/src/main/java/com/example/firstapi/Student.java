package com.example.firstapi;

public class Student {
    private String name;
    private int age;

    Student(String n, int a){
        this.name = n;
        this.age = a;
    }
    public String getName(){ // Default access modifiers do not work with JSON
        return name;
    }
    public int getAge(){
        return age;
    }
}
