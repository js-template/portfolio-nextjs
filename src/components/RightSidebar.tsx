"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
  LinearProgress,
} from "@mui/material";

interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

const RightSidebar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const navigationItems: NavigationItem[] = [
    { id: "hero", label: "Home", href: "#hero" },
    { id: "services", label: "My Services", href: "#services" },
    { id: "education", label: "Education", href: "#education" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "portfolio", label: "Portfolio", href: "#portfolio" },
    { id: "testimonials", label: "Testimonials", href: "#testimonials" },
    { id: "blog", label: "Latest Blog", href: "#blog" },
    { id: "contact", label: "Get In Touch", href: "#contact" },
  ];

  // Handle scroll progress and active section detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Find active section based on scroll position
      const sections = navigationItems.map((item) =>
        document.getElementById(item.id)
      );
      const currentSection = sections.find((section) => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: 240,
        height: "100vh",
        position: "fixed",
        right: 0,
        top: 0,
        p: 2,
        display: "flex",
        flexDirection: "column",
        borderLeft: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 2, pt: 2 }}>
        <Typography
          variant="overline"
          sx={{ fontWeight: 600, color: "text.secondary" }}
        >
          On this page
        </Typography>
      </Box>

      {/* Scroll Progress */}
      <Box sx={{ mb: 2 }}>
        <LinearProgress
          variant="determinate"
          value={scrollProgress}
          sx={{
            height: 2,
            borderRadius: 1,
            backgroundColor: "divider",
            "& .MuiLinearProgress-bar": {
              backgroundColor: "primary.main",
            },
          }}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Navigation Menu */}
      <List sx={{ flex: 1 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleNavClick(item.href)}
              selected={activeSection === item.id}
              sx={{
                borderRadius: 1,
                py: 1,
                px: 2,
                "&.Mui-selected": {
                  backgroundColor: "primary.main",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                },
                "&:hover": {
                  backgroundColor: "action.hover",
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  variant: "body2",
                  fontWeight: activeSection === item.id ? 600 : 400,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Quick Stats */}
      <Box sx={{ mt: "auto" }}>
        <Typography
          variant="overline"
          sx={{ fontWeight: 600, color: "text.secondary" }}
        >
          Quick Stats
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Projects
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              50+
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Experience
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              5+ Years
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Clients
            </Typography>
            <Typography variant="body2" fontWeight="medium">
              100+
            </Typography>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};

export default RightSidebar;
