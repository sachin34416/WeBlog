package com.Sachin.BlogServer.service;

import com.Sachin.BlogServer.Entity.Post;

import java.util.List;

public interface PostService {

    Post savePost(Post post);
    List<Post> getAllPosts();
    Post getPostById(Long postid);
    void likePost(long postid);
    List<Post> searchByName(String name);
}
