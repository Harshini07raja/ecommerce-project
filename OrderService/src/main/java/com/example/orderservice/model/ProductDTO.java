package com.example.orderservice.model;

import lombok.Data;

@Data
public class ProductDTO {

    private String id;
    private String productName;
    private Double price;
    private Integer stock;
}