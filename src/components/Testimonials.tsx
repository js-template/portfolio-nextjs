"use client";
import React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Rating,
} from "@mui/material";
import { FormatQuote } from "@mui/icons-material";

interface TestimonialItem {
  id: number;
  name: string;
  position: string;
  company: string;
  avatar: string;
  rating: number;
  testimonial: string;
}

const Testimonials: React.FC = () => {
  const testimonials: TestimonialItem[] = [
    {
      id: 1,
      name: "Edward Newgate",
      position: "Founder",
      company: "Circle",
      avatar: "/avatar1.jpg",
      rating: 5,
      testimonial:
        "John delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise helped us achieve a 40% increase in conversions. Highly recommended!",
    },
    {
      id: 2,
      name: "Erica Lynda",
      position: "Lead Designer",
      company: "Team",
      avatar: "/avatar2.jpg",
      rating: 5,
      testimonial:
        "Working with John was a fantastic experience. He understood our vision perfectly and delivered a beautiful, user-friendly design that exceeded our expectations.",
    },
    {
      id: 3,
      name: "Rebecca Lawson",
      position: "Product Manager",
      company: "Spotify",
      avatar: "/avatar3.jpg",
      rating: 5,
      testimonial:
        "John's development skills are outstanding. He built our mobile app with clean code and excellent performance. The project was delivered on time and within budget.",
    },
  ];

  return (
    <Box
      id="testimonials"
      sx={{
        py: 8,
        backgroundColor: "background.default",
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
            Testimonials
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
            Don't just take my word for it. Here's what some of my amazing
            clients have to say about working with me.
          </Typography>
        </Box>

        {/* Testimonials Grid */}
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
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: (theme) =>
                    theme.palette.mode === "light"
                      ? "0 8px 25px rgba(0,0,0,0.15)"
                      : "0 8px 25px rgba(0,0,0,0.4)",
                },
              }}
            >
              {/* Quote Icon */}
              <Box
                sx={{
                  position: "absolute",
                  top: -12,
                  left: 24,
                  width: 48,
                  height: 48,
                  backgroundColor: "primary.main",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1,
                }}
              >
                <FormatQuote sx={{ color: "white", fontSize: 24 }} />
              </Box>

              <CardContent
                sx={{
                  p: 4,
                  pt: 5,
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Rating */}
                <Box sx={{ mb: 2 }}>
                  <Rating
                    value={testimonial.rating}
                    readOnly
                    size="small"
                    sx={{
                      "& .MuiRating-iconFilled": {
                        color: "primary.main",
                      },
                    }}
                  />
                </Box>

                {/* Testimonial Text */}
                <Typography
                  variant="body1"
                  sx={{
                    mb: 3,
                    lineHeight: 1.6,
                    fontStyle: "italic",
                    flexGrow: 1,
                    color: "text.secondary",
                  }}
                >
                  "{testimonial.testimonial}"
                </Typography>

                {/* Client Info */}
                <Box sx={{ display: "flex", alignItems: "center", mt: "auto" }}>
                  <Avatar
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    sx={{
                      width: 56,
                      height: 56,
                      mr: 2,
                      border: 2,
                      borderColor: "primary.main",
                    }}
                  >
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      {testimonial.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {testimonial.position}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight="medium"
                    >
                      {testimonial.company}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Stats Section */}
        <Box
          sx={{
            p: 4,
            backgroundColor: "primary.main",
            borderRadius: 3,
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Client Satisfaction
          </Typography>
          <Typography
            variant="body1"
            sx={{ mb: 4, opacity: 0.9, maxWidth: "600px", mx: "auto" }}
          >
            I'm proud to maintain excellent relationships with my clients and
            deliver results that exceed expectations.
          </Typography>

          {/* Stats Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(3, 1fr)",
              },
              gap: 4,
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            <Box>
              <Typography variant="h3" fontWeight="bold">
                100%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Client Satisfaction
              </Typography>
            </Box>
            <Box>
              <Typography variant="h3" fontWeight="bold">
                50+
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Projects Completed
              </Typography>
            </Box>
            <Box>
              <Typography variant="h3" fontWeight="bold">
                5+
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Years Experience
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
