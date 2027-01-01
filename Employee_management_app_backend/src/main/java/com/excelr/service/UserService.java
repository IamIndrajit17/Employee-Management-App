package com.excelr.service;
import java.util.List;
import java.util.Optional;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.excelr.entity.User;
import com.excelr.repo.UserRepository;

@Service
public class UserService {
	
	
	private final BCryptPasswordEncoder bCryptPasswordEncoder;
	
	private final UserRepository userRepo;
	
	public UserService ( BCryptPasswordEncoder bCryptPasswordEncoder,UserRepository userRepo) {
		
		this.userRepo= userRepo;
		this.bCryptPasswordEncoder=bCryptPasswordEncoder;
		
	}
	 
	// to read all the user
	public List<User> getUsers(){
		
		return userRepo.findAll();
	}
	
	// to read single user
	public Optional<User> getUser(Integer id) {
		return userRepo.findById(id);
		
	}
	
	// to add user/register
	public User addUser(User user) {
		user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
		
		return userRepo.save(user);
	}
	
	// to update the user
	public User updateUser(User user) {
		return userRepo.save(user);
	}
	
	// to delete user
	public void deleteUser(Integer id)
	{
		userRepo.deleteById(id);
	}
	
	
	// for login to say user is present or not 
	public boolean authenticate(String username, String password) {
		
	 User user=userRepo.findByUsername(username);
	 System.out.println("username : "+username);
	 System.out.println(user);
	 
	 if(user == null) {
		 throw new UsernameNotFoundException("user not found");
	 }
	 
	   boolean matched = bCryptPasswordEncoder.matches(password, user.getPassword());
	   System.out.println("password matched : "+matched);
	   
	   if(!matched) {
		   throw new BadCredentialsException("Worng password");
	   }
	   
	   return true;
	 
	}

}
