package com.Sachin.BlogServer.service;

import com.Sachin.BlogServer.Entity.Comment;
import com.Sachin.BlogServer.Entity.Post;
import com.Sachin.BlogServer.repository.CommentRepository;
import com.Sachin.BlogServer.repository.PostRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.Optional;
import java.util.List;

@Service
public class CommentServiceImpl implements CommentService{
    @Autowired
    private CommentRepository commentRepository;
    @Autowired
    private PostRepository postRepository;

    public Comment createComment(Long postid,String postedBy,String content){
        Optional<Post> optionalPost=postRepository.findById(postid);
        if (optionalPost.isPresent()){
            Comment comment=new Comment();
            comment.setPost(optionalPost.get());
            comment.setContent(content);
            comment.setPostedBy(postedBy);
            comment.setCreatedAt(new Date());

            return commentRepository.save(comment);
        }
        else{
            throw new EntityNotFoundException("Post Not Found");
        }
    }
    public List<Comment> getCommentsByPostId(Long postid) {
        return commentRepository.findByPostId(postid);
    }
}
