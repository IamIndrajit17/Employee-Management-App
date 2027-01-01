package com.excelr.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.entity.LoginRequest;
import com.excelr.entity.User;
import com.excelr.service.UserService;

import jakarta.servlet.http.HttpSession;

@RestController
public class UserController {
	
	private UserService userService;
	
	@Autowired
	public UserController(UserService userService) {
		
		this.userService=userService;
	}
     
	// to read all user
	@GetMapping("/users")
	public List<User> getUsers(){
		return userService.getUsers();
		
	}
	
	// to read single user
	@GetMapping("user/{id}")
	public Optional<User> getUser(@PathVariable Integer id){
		return userService.getUser(id);
	}
	
	// to update user
	@PutMapping("/update-user/{id}")
	public User updateUser(@RequestBody User user, @PathVariable Integer id) {
		return userService.updateUser(user);
	}
	
	// to delete user
	@DeleteMapping("delete/{id}")
	public void deleteUser(@PathVariable Integer id) {
		userService.deleteUser(id);
	}
	
	// to register user
	@PostMapping("/register")
	public ResponseEntity<User> newUser(@RequestBody User user){
	
		User newUser = userService.addUser(user);
		
		return ResponseEntity.status(HttpStatus.CREATED).body(newUser);
		
	}
	
	
	// to login user
	@PostMapping("/login")
	public ResponseEntity<String> login(@RequestBody LoginRequest loginRequest, HttpSession session ){
	   
		try {
			boolean authenticated = userService.authenticate(
					
					loginRequest.getUsername(),
					loginRequest.getPassword()
					);
			
			if(authenticated) {
				session.setAttribute("user",loginRequest.getUsername());
				
				return ResponseEntity.ok("Login successfull");
			}
			
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
			
			
		}catch (Exception e) {
			 return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
		}
		
		
		
	}
	
	
}
