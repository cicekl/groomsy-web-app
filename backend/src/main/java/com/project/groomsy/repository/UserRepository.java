package com.project.groomsy.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.project.groomsy.model.User;

public interface UserRepository extends JpaRepository<User,Long>{

}
