package com.Sachin.BlogServer.service;

import com.Sachin.BlogServer.Entity.Post;
import com.Sachin.BlogServer.repository.PostRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class PostServiceimpl implements PostService{

    @Autowired
    private PostRepository postRepository;

    public Post savePost(Post post){
        post.setLikeCount(0);
        post.setViewCount(0);
        post.setDate(new Date());

        return postRepository.save(post);
    }
    public List<Post> getAllPosts(){
        return postRepository.findAll();

    }
    public Post getPostById(Long postid){
        Optional<Post> optionalPost=postRepository.findById(postid);
        if(optionalPost.isPresent()){
            Post post=optionalPost.get();
            post.setViewCount(post.getViewCount());
            return postRepository.save(post);
        }
        else{
            throw new EntityNotFoundException("Post not Found");
        }
    }
    public void likePost(long postid){
        Optional<Post> optionalPost=postRepository.findById(postid);
        if(optionalPost.isPresent()){
            Post post=optionalPost.get();
            post.setLikeCount(post.getLikeCount()+1);
            postRepository.save(post);
        }
        else{
            throw new EntityNotFoundException("Post Not Found"+postid);
        }
    }
    public List<Post> searchByName(String name){
        return postRepository.findAllByNameContaining(name);
    }
}
