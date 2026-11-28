package com.smartcafe.smartcafe.controller;
import java.util.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.smartcafe.smartcafe.model.CafeTable;
import com.smartcafe.smartcafe.repository.CafeTableRepository;
import lombok.AllArgsConstructor;
@RestController
@RequestMapping("/api/tables")
@AllArgsConstructor
public class TableQueryController {
    private final CafeTableRepository cafeTableRepository;
    @GetMapping
    public List<CafeTable> getAllTables(){
        return cafeTableRepository.findAll();
    }
}
