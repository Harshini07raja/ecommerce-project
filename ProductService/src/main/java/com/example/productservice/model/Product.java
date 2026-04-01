package com.example.productservice.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "products")
@NoArgsConstructor
public class Product {

    @Id
    private String id;

    private String productName;
    private Double price;
    private Integer stock;
}