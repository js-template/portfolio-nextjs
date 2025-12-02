"use client";
import React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Button,
} from "@mui/material";
import {
  DesignServices,
  Code,
  Smartphone,
  TrendingUp,
  Palette,
  Speed,
} from "@mui/icons-material";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}

const MyServices: React.FC = () => {
  const services: Service[] = [
    {
      icon: DesignServices,
      title: "Web Development",
      description:
        "I create responsive and modern websites using the latest technologies and best practices.",
      features: ["Responsive Design", "Modern Frameworks", "SEO Optimization"],
    },
    {
      icon: Smartphone,
      title: "App Development",
      description:
        "Building mobile applications that provide seamless user experiences across platforms.",
      features: ["Cross Platform", "Native Performance", "User Friendly"],
    },
    {
      icon: Palette,
      title: "UI UX Design",
      description:
        "Designing intuitive and beautiful user interfaces that enhance user engagement.",
      features: ["User Research", "Wireframing", "Prototyping"],
    },
    {
      icon: TrendingUp,
      title: "Graphics Design",
      description:
        "Creating visual content that communicates your brand message effectively.",
      features: ["Brand Identity", "Print Design", "Digital Graphics"],
    },
    {
      icon: Code,
      title: "Video Editing",
      description:
        "Professional video editing services for marketing and promotional content.",
      features: ["Motion Graphics", "Color Grading", "Audio Sync"],
    },
    {
      icon: Speed,
      title: "Advertising",
      description:
        "Strategic advertising campaigns that drive engagement and conversions.",
      features: ["Digital Marketing", "Social Media", "Campaign Strategy"],
    },
  ];

  return (
    <Box
      id="services"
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
            My Services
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
            I offer a comprehensive range of services to help bring your digital
            vision to life. From concept to completion, I'm here to support your
            project every step of the way.
          </Typography>
        </Box>

        {/* Services Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 3,
            mb: 6,
          }}
        >
          {services.map((service, index) => (
            <Card
              key={index}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: (theme) =>
                    theme.palette.mode === "light"
                      ? "0 8px 25px rgba(0,0,0,0.15)"
                      : "0 8px 25px rgba(0,0,0,0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 4, flexGrow: 1 }}>
                {/* Service Icon */}
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    backgroundColor: "primary.main",
                    mb: 3,
                  }}
                >
                  <service.icon sx={{ fontSize: 32, color: "white" }} />
                </Avatar>

                {/* Service Title */}
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ mb: 2 }}
                >
                  {service.title}
                </Typography>

                {/* Service Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3, lineHeight: 1.6 }}
                >
                  {service.description}
                </Typography>

                {/* Service Features */}
                <Box sx={{ mb: 3 }}>
                  {service.features.map((feature, featureIndex) => (
                    <Box
                      key={featureIndex}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: "primary.main",
                          mr: 2,
                        }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* Learn More Button */}
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    mt: "auto",
                    borderColor: "primary.main",
                    color: "primary.main",
                    "&:hover": {
                      backgroundColor: "primary.main",
                      color: "white",
                    },
                  }}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Call to Action */}
        <Box
          sx={{
            textAlign: "center",
            p: 4,
            backgroundColor: "primary.main",
            borderRadius: 3,
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Advertising
          </Typography>
          <Typography
            variant="body1"
            sx={{ mb: 3, opacity: 0.9, maxWidth: "600px", mx: "auto" }}
          >
            Looking for a custom solution? I'd love to discuss your project and
            see how I can help bring your vision to life. Let's create something
            amazing together.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "white",
              color: "primary.main",
              px: 4,
              py: 1.5,
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "grey.100",
              },
            }}
          >
            Get Started
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default MyServices;
