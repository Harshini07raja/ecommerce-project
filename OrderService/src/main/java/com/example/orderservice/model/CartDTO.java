package com.example.orderservice.model;

import lombok.Data;
import java.util.List;

@Data
public class CartDTO {

    private String id;
    private Integer userId;
    private List<String> productIds;
}