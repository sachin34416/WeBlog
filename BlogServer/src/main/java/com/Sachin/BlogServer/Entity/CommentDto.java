package com.Sachin.BlogServer.Entity;

public class CommentDto {
    private Long postid;
    private String postedBy;
    private String content;

    public CommentDto() {}


    public CommentDto(Long postid, String postedBy, String content) {
        this.postid = postid;
        this.postedBy = postedBy;
        this.content = content;
    }


    public Long getPostid() {
        return postid;
    }

    public void setPostid(Long postid) {
        this.postid = postid;
    }

    public String getPostedBy() {
        return postedBy;
    }

    public void setPostedBy(String postedBy) {
        this.postedBy = postedBy;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

}
