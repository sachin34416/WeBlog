package com.Sachin.BlogServer.Entity;

import jakarta.persistence.*;
import lombok.Data;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.Date;
import java.util.List;

import static jakarta.persistence.GenerationType.IDENTITY;

@Entity
@Data

public class Post {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    private Long id;

    private String name;

    @Column(length = 5000)
    private String content;

    private String postedBy;
    @Column(length=5000)
    private String img;

    private Date date;

    private int likeCount;

    private int viewCount;

    private List<String> tags;
}
