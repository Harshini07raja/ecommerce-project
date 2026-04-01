package com.example.userservice.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "users")

public class User {

    @Id
    private String id;

   
    @Indexed(unique = true)
    private Integer userId;

    @NonNull
    private String userName;
    private String password;
    private String role; // "ADMIN" or "USER"
}
