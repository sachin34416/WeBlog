package com.Sachin.BlogServer.controller;

import com.Sachin.BlogServer.Entity.Comment;
import com.Sachin.BlogServer.Entity.CommentDto;
import com.Sachin.BlogServer.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/")
@CrossOrigin(origins="*")
public class CommentController {
    @Autowired
    private CommentService commentService;
    @PostMapping("comments/create")
    public ResponseEntity<?> createComment(@RequestBody CommentDto request) {
        try {
            return ResponseEntity.ok(
                    commentService.createComment(
                            request.getPostid(),
                            request.getPostedBy(),
                            request.getContent()
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(e.getMessage());
        }
    }
    @GetMapping("/comments/{postid}")
    public ResponseEntity<?> getElementsByPostId(@PathVariable Long postid){
        try{
            return ResponseEntity.ok(commentService.getCommentsByPostId(postid));
        }
        catch(Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Something Went Wrong");
        }
    }


}
