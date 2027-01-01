package com.excelr.controller;

import java.util.List;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.entity.Employee;
import com.excelr.service.EmployeeService;

@RestController
public class EmployeeController {
      
	@Autowired
	private EmployeeService empService;
	
	// to create a employee
	@PostMapping("/add-employee")
	public Employee addEmployee(@RequestBody Employee employee) {
		
		return empService.addEmployee(employee);
	}
	
	// to read all employee
	@GetMapping("/all-employees")
	public List<Employee> getAllEmployees(){
	return empService.getAllEmployee();
	}
	
	// to read single employee
	@GetMapping("/single-emp/{id}")
	public Optional<Employee> readSingleEmp(@PathVariable Integer id){
		return empService.getEmployee(id);
	}
	
	// to update an employee
	@PutMapping("/update-employee")
	public Employee updateEmployee(@RequestBody Employee employee) {
		return empService.updateEmployee(employee);
	}
	
	// to delete an employee
	@DeleteMapping("/delete-employee/{id}")
	public Boolean deleteEmployee(@PathVariable Integer id) {
		return empService.deleteEmpById(id);
	}
	
	
}
