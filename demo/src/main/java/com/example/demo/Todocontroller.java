package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/todos")
public class Todocontroller {

    @Autowired
    private Todorepository repo;

    // CREATE TODO
    @PostMapping
    public ResponseEntity<?> createTodo(@RequestBody Todomodel todo) {
        try {
            return ResponseEntity.ok(repo.save(todo));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error creating todo");
        }
    }

    // GET ALL TODOS
    @GetMapping
    public ResponseEntity<List<Todomodel>> getAllTodos() {
        return ResponseEntity.ok(repo.findAll());
    }

    // GET TODO BY ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getTodoById(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // UPDATE TODO
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTodo(@PathVariable Long id, @RequestBody Todomodel newTodo) {
        return repo.findById(id).map(todo -> {
            todo.setTitle(newTodo.getTitle());
            todo.setDescription(newTodo.getDescription());
            todo.setDone(newTodo.isDone());
            return ResponseEntity.ok(repo.save(todo));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE TODO
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTodo(@PathVariable Long id) {
        try {
            repo.deleteById(id);
            return ResponseEntity.ok("Deleted Successfully");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Delete Failed");
        }
    }
}
