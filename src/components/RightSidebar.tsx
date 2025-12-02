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
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Home,
  Work,
  School,
  BusinessCenter,
  FolderOpen,
  Reviews,
  Article,
  ContactMail,
  ChevronLeft,
  ChevronRight,
  LightMode,
  DarkMode,
} from "@mui/icons-material";
import { useThemeMode } from "../contexts/ThemeContext";

interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
}

const RightSidebar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const { mode, toggleColorMode } = useThemeMode();

  const navigationItems: NavigationItem[] = [
    { id: "hero", label: "Home", href: "#hero", icon: Home },
    { id: "services", label: "My Services", href: "#services", icon: Work },
    { id: "education", label: "Education", href: "#education", icon: School },
    {
      id: "experience",
      label: "Experience",
      href: "#experience",
      icon: BusinessCenter,
    },
    {
      id: "portfolio",
      label: "Portfolio",
      href: "#portfolio",
      icon: FolderOpen,
    },
    {
      id: "testimonials",
      label: "Testimonials",
      href: "#testimonials",
      icon: Reviews,
    },
    { id: "blog", label: "Latest Blog", href: "#blog", icon: Article },
    {
      id: "contact",
      label: "Get In Touch",
      href: "#contact",
      icon: ContactMail,
    },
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
        width: isCollapsed ? 70 : 240,
        height: "100vh",
        position: "fixed",
        right: 0,
        top: 0,
        p: isCollapsed ? 1 : 2,
        display: "flex",
        flexDirection: "column",
        borderLeft: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        overflow: "hidden",
        transition: "width 0.3s ease-in-out",
      }}
    >
      {/* Header with Dark Mode Toggle and Collapse Button */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
          mb: 2,
          pt: 1,
          flexDirection: isCollapsed ? "column" : "row",
          gap: isCollapsed ? 1 : 0,
        }}
      >
        {/* Dark Mode Toggle */}
        <Tooltip title={mode === "dark" ? "Light Mode" : "Dark Mode"}>
          <IconButton
            onClick={toggleColorMode}
            size={isCollapsed ? "medium" : "small"}
            sx={{
              color: "text.secondary",
              "&:hover": {
                color: "primary.main",
              },
            }}
          >
            {mode === "dark" ? (
              <LightMode fontSize={isCollapsed ? "medium" : "small"} />
            ) : (
              <DarkMode fontSize={isCollapsed ? "medium" : "small"} />
            )}
          </IconButton>
        </Tooltip>

        {!isCollapsed && (
          <Typography
            variant="overline"
            sx={{ fontWeight: 600, color: "text.secondary" }}
          >
            Navigation
          </Typography>
        )}

        {/* Collapse Toggle */}
        <Tooltip title={isCollapsed ? "Expand" : "Collapse"}>
          <IconButton
            onClick={() => setIsCollapsed(!isCollapsed)}
            size={isCollapsed ? "medium" : "small"}
            sx={{
              color: "text.secondary",
              "&:hover": {
                color: "primary.main",
              },
            }}
          >
            {isCollapsed ? (
              <ChevronLeft fontSize={isCollapsed ? "medium" : "small"} />
            ) : (
              <ChevronRight fontSize={isCollapsed ? "medium" : "small"} />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Scroll Progress */}
      {!isCollapsed && (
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
      )}

      <Divider sx={{ mb: 2 }} />

      {/* Navigation Menu */}
      <List sx={{ flex: 1 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
            <Tooltip title={isCollapsed ? item.label : ""} placement="left">
              <ListItemButton
                onClick={() => handleNavClick(item.href)}
                selected={activeSection === item.id}
                sx={{
                  borderRadius: 1,
                  py: isCollapsed ? 1.5 : 1,
                  px: isCollapsed ? 1 : 2,
                  minHeight: isCollapsed ? 48 : 40,
                  justifyContent: isCollapsed ? "center" : "flex-start",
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
                <item.icon
                  fontSize={isCollapsed ? "large" : "small"}
                  sx={{
                    mr: isCollapsed ? 0 : 1,
                    color:
                      activeSection === item.id ? "inherit" : "text.secondary",
                  }}
                />
                {!isCollapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: activeSection === item.id ? 600 : 400,
                    }}
                  />
                )}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default RightSidebar;
