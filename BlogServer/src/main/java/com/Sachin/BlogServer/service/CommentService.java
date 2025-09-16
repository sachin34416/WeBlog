package com.Sachin.BlogServer.service;

import com.Sachin.BlogServer.Entity.Comment;

import java.util.List;

public interface CommentService {
    Comment createComment(Long postid, String postedBy, String content);
    List<Comment> getCommentsByPostId(Long postid);
}
