"use client";
import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Avatar,
  Chip,
} from "@mui/material";
import { ArrowDownward, PlayArrow } from "@mui/icons-material";

const HeroBanner: React.FC = () => {
  const handleScrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box
      id="hero"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "background.paper",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {" "}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Left Content */}
          <Box sx={{ flex: 1, maxWidth: { md: "50%" } }}>
            <Box sx={{ mb: 3 }}>
              <Chip
                label="👋 Hello, I'm John"
                sx={{
                  backgroundColor: "primary.main",
                  color: "white",
                  fontWeight: 500,
                  mb: 2,
                }}
              />
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4rem" },
                fontWeight: 700,
                lineHeight: 1.1,
                mb: 3,
                background: "linear-gradient(45deg, #FF6B35, #F7931E)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              I design products
              <br />
              that delight and
              <br />
              inspire people.
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                fontSize: "1.125rem",
                lineHeight: 1.6,
                mb: 4,
                maxWidth: "500px",
              }}
            >
              I'm a passionate UI/UX designer and developer with 5+ years of
              experience creating digital experiences that combine beautiful
              design with seamless functionality.
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleScrollToServices}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              >
                View My Work
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayArrow />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  borderRadius: 2,
                  borderColor: "primary.main",
                  color: "primary.main",
                  "&:hover": {
                    borderColor: "primary.dark",
                    backgroundColor: "primary.main",
                    color: "white",
                  },
                }}
              >
                Watch Video
              </Button>
            </Box>

            {/* Stats */}
            <Box
              sx={{
                display: "flex",
                gap: 4,
                mt: 6,
                pt: 4,
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              <Box>
                <Typography variant="h4" fontWeight="bold" color="primary.main">
                  50+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Projects Completed
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight="bold" color="primary.main">
                  100+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Happy Clients
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight="bold" color="primary.main">
                  5+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Years Experience
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Right Content - Hero Image */}
          <Box sx={{ flex: 1, maxWidth: { md: "50%" } }}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* Main Hero Image */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 300, md: 400 },
                  height: { xs: 300, md: 400 },
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #FF6B35, #F7931E)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -20,
                    left: -20,
                    right: -20,
                    bottom: -20,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #FF6B35, #F7931E)",
                    opacity: 0.1,
                    zIndex: -1,
                  },
                }}
              >
                <Avatar
                  src="/hero-image.jpg"
                  alt="John Doe"
                  sx={{
                    width: { xs: 280, md: 380 },
                    height: { xs: 280, md: 380 },
                    border: 4,
                    borderColor: "white",
                  }}
                >
                  <Typography variant="h1" color="white">
                    JD
                  </Typography>
                </Avatar>
              </Box>

              {/* Floating Elements */}
              <Box
                sx={{
                  position: "absolute",
                  top: "20%",
                  right: "10%",
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  p: 2,
                  boxShadow: 3,
                  animation: "float 3s ease-in-out infinite",
                  "@keyframes float": {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                  },
                }}
              >
                <Typography variant="body2" fontWeight="bold">
                  UI/UX Design
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Expert Level
                </Typography>
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  bottom: "20%",
                  left: "10%",
                  backgroundColor: "primary.main",
                  color: "white",
                  borderRadius: 2,
                  p: 2,
                  boxShadow: 3,
                  animation: "float 3s ease-in-out infinite 1.5s",
                }}
              >
                <Typography variant="body2" fontWeight="bold">
                  Frontend Dev
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  React & Next.js
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Scroll Indicator */}
        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={handleScrollToServices}
        >
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Scroll Down
          </Typography>
          <ArrowDownward
            sx={{
              color: "primary.main",
              animation: "bounce 2s infinite",
              "@keyframes bounce": {
                "0%, 20%, 50%, 80%, 100%": { transform: "translateY(0)" },
                "40%": { transform: "translateY(-10px)" },
                "60%": { transform: "translateY(-5px)" },
              },
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default HeroBanner;
