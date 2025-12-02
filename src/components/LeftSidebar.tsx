"use client";
import React from "react";
import {
  Box,
  Avatar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
  FormControlLabel,
  Paper,
  Chip,
} from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  GitHub,
  Twitter,
  Instagram,
  LightMode,
  DarkMode,
  Download,
} from "@mui/icons-material";
import { useThemeMode } from "../contexts/ThemeContext";

const LeftSidebar: React.FC = () => {
  const { mode, toggleColorMode } = useThemeMode();

  const contactInfo = [
    {
      icon: Email,
      text: "hello@example.com",
      href: "mailto:hello@example.com",
    },
    { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: LocationOn, text: "New York, USA", href: "#" },
  ];

  const socialLinks = [
    { icon: LinkedIn, href: "https://linkedin.com", color: "#0077B5" },
    { icon: GitHub, href: "https://github.com", color: "#333" },
    { icon: Twitter, href: "https://twitter.com", color: "#1DA1F2" },
    { icon: Instagram, href: "https://instagram.com", color: "#E4405F" },
  ];

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "AWS",
    "Docker",
    "GraphQL",
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        width: 280,
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        p: 3,
        display: "flex",
        flexDirection: "column",
        borderRight: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        overflowY: "auto",
      }}
    >
      {/* Profile Section */}
      <Box sx={{ textAlign: "center", mb: 3 }}>
        <Avatar
          src="/profile-image.jpg"
          alt="Profile"
          sx={{
            width: 120,
            height: 120,
            mx: "auto",
            mb: 2,
            border: 3,
            borderColor: "primary.main",
          }}
        >
          JD
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          John Doe
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          I design products that delight and inspire people.
        </Typography>
        <Chip
          label="Available for work"
          color="primary"
          size="small"
          sx={{ mb: 2 }}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Contact Information */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Contact
        </Typography>
        <List dense>
          {contactInfo.map((item, index) => (
            <ListItem
              key={index}
              component="a"
              href={item.href}
              sx={{
                px: 0,
                py: 0.5,
                textDecoration: "none",
                color: "inherit",
                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  variant: "body2",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Social Links */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Social
        </Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {socialLinks.map((social, index) => (
            <IconButton
              key={index}
              component="a"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              sx={{
                color: social.color,
                "&:hover": {
                  backgroundColor: `${social.color}20`,
                },
              }}
            >
              <social.icon fontSize="small" />
            </IconButton>
          ))}
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Skills */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Skills
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
          {skills.map((skill, index) => (
            <Chip
              key={index}
              label={skill}
              size="small"
              variant="outlined"
              sx={{ fontSize: "0.75rem" }}
            />
          ))}
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Download CV Button */}
      <Box sx={{ mb: 3 }}>
        <IconButton
          component="a"
          href="/cv.pdf"
          download
          sx={{
            width: "100%",
            py: 1.5,
            backgroundColor: "primary.main",
            color: "white",
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "primary.dark",
            },
          }}
        >
          <Download sx={{ mr: 1 }} />
          <Typography variant="body2" fontWeight="medium">
            Download CV
          </Typography>
        </IconButton>
      </Box>

      {/* Theme Toggle */}
      <Box sx={{ mt: "auto" }}>
        <Divider sx={{ mb: 2 }} />
        <FormControlLabel
          control={
            <Switch
              checked={mode === "dark"}
              onChange={toggleColorMode}
              icon={<LightMode />}
              checkedIcon={<DarkMode />}
            />
          }
          label={
            <Typography variant="body2">
              {mode === "dark" ? "Dark" : "Light"} Mode
            </Typography>
          }
        />
      </Box>
    </Paper>
  );
};

export default LeftSidebar;
