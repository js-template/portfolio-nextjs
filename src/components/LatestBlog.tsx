"use client";
import React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Avatar,
} from "@mui/material";
import { CalendarToday, AccessTime, ArrowForward } from "@mui/icons-material";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  publishDate: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  featured?: boolean;
}

const LatestBlog: React.FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "How to make web templates",
      excerpt:
        "Learn the essential steps and best practices for creating professional web templates that are both beautiful and functional.",
      image: "/blog1.jpg",
      category: "Web Design",
      publishDate: "Dec 15, 2023",
      readTime: "5 min read",
      author: {
        name: "John Doe",
        avatar: "/author.jpg",
      },
      featured: true,
    },
    {
      id: 2,
      title: "How to make web templates",
      excerpt:
        "Discover the latest trends in mobile app development and how to implement them in your next project.",
      image: "/blog2.jpg",
      category: "Mobile Development",
      publishDate: "Dec 10, 2023",
      readTime: "7 min read",
      author: {
        name: "John Doe",
        avatar: "/author.jpg",
      },
      featured: false,
    },
    {
      id: 3,
      title: "How to make web templates",
      excerpt:
        "A comprehensive guide to creating user interfaces that are both accessible and delightful to use.",
      image: "/blog3.jpg",
      category: "UI/UX Design",
      publishDate: "Dec 5, 2023",
      readTime: "6 min read",
      author: {
        name: "John Doe",
        avatar: "/author.jpg",
      },
      featured: false,
    },
  ];

  return (
    <Box
      id="blog"
      sx={{
        py: 8,
        backgroundColor: "background.paper",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 700,
              mb: 2,
              color: "text.primary",
            }}
          >
            Latest Blog
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: "1.125rem",
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Stay updated with my latest thoughts on design, development, and
            technology. I share insights, tutorials, and industry trends.
          </Typography>
        </Box>

        {/* Blog Posts Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 3,
            mb: 6,
          }}
        >
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: (theme) =>
                    theme.palette.mode === "light"
                      ? "0 12px 30px rgba(0,0,0,0.15)"
                      : "0 12px 30px rgba(0,0,0,0.4)",
                  "& .blog-image": {
                    transform: "scale(1.05)",
                  },
                },
              }}
            >
              {/* Featured Badge */}
              {post.featured && (
                <Chip
                  label="Featured"
                  color="primary"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    zIndex: 2,
                    fontWeight: 600,
                  }}
                />
              )}

              {/* Blog Image */}
              <Box sx={{ height: 200, overflow: "hidden" }}>
                <CardMedia
                  component="div"
                  className="blog-image"
                  sx={{
                    height: "100%",
                    backgroundColor: "grey.200",
                    backgroundImage: `linear-gradient(45deg, ${
                      post.category === "Web Design"
                        ? "#FF6B35"
                        : post.category === "Mobile Development"
                        ? "#2196F3"
                        : "#9C27B0"
                    }, ${
                      post.category === "Web Design"
                        ? "#F7931E"
                        : post.category === "Mobile Development"
                        ? "#64B5F6"
                        : "#BA68C8"
                    })`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "transform 0.3s ease-in-out",
                  }}
                >
                  <Typography variant="h4" color="white" fontWeight="bold">
                    {post.title
                      .split(" ")
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")}
                  </Typography>
                </CardMedia>
              </Box>

              {/* Blog Content */}
              <CardContent
                sx={{
                  p: 3,
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Category */}
                <Chip
                  label={post.category}
                  size="small"
                  variant="outlined"
                  sx={{
                    alignSelf: "flex-start",
                    mb: 2,
                    borderColor: "primary.main",
                    color: "primary.main",
                    fontSize: "0.75rem",
                  }}
                />

                {/* Title */}
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{
                    mb: 2,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {post.title}
                </Typography>

                {/* Excerpt */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 3,
                    lineHeight: 1.6,
                    flexGrow: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {post.excerpt}
                </Typography>

                {/* Meta Information */}
                <Box sx={{ mt: "auto" }}>
                  {/* Date and Read Time */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarToday
                        sx={{ fontSize: 14, mr: 0.5, color: "text.secondary" }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {post.publishDate}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <AccessTime
                        sx={{ fontSize: 14, mr: 0.5, color: "text.secondary" }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {post.readTime}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Author */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar
                        src={post.author.avatar}
                        alt={post.author.name}
                        sx={{ width: 32, height: 32, mr: 1 }}
                      >
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar>
                      <Typography variant="body2" fontWeight="medium">
                        {post.author.name}
                      </Typography>
                    </Box>
                    <Button
                      size="small"
                      endIcon={<ArrowForward fontSize="small" />}
                      sx={{
                        textTransform: "none",
                        fontWeight: 500,
                        color: "primary.main",
                      }}
                    >
                      Read More
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* View All Posts Button */}
        <Box sx={{ textAlign: "center" }}>
          <Button
            variant="outlined"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            View All Posts
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default LatestBlog;
