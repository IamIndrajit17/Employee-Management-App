package com.excelr.service;

import java.util.List;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Employee;
import com.excelr.repo.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository empRepo;

    // to create an employee
    public Employee addEmployee(Employee employee) {
        return empRepo.save(employee);
    }

    // to read all the employee
    public List<Employee> getAllEmployee() {
        return empRepo.findAll();
    }

    // to read single employee
    public Optional<Employee> getEmployee(Integer id) {
        return empRepo.findById(id);
    }

    // to update employee
    public Employee updateEmployee(Employee employee) {
        Optional<Employee> empId = empRepo.findById(employee.getId());
        Employee emp = empId.get();

        emp.setName(employee.getName());
        emp.setDepertment(employee.getDepertment());
        emp.setSalary(employee.getSalary());

        return empRepo.save(emp);
    }

    // to delete employee based on id
    public Boolean deleteEmpById(Integer id) {
        empRepo.deleteById(id);
        return true;
    }
}