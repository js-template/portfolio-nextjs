"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Launch, GitHub, Close, ArrowForward } from "@mui/icons-material";

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [filter, setFilter] = useState<string>("All");

  const projects: ProjectItem[] = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "A modern e-commerce platform built with React and Node.js, featuring real-time inventory management and secure payment processing.",
      image: "/project1.jpg",
      category: "Web Development",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true,
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description:
        "A secure mobile banking application with biometric authentication and real-time transaction monitoring.",
      image: "/project2.jpg",
      category: "Mobile App",
      technologies: ["React Native", "Firebase", "TypeScript"],
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      id: 3,
      title: "Brand Identity Design",
      description:
        "Complete brand identity design for a tech startup, including logo, color palette, and brand guidelines.",
      image: "/project3.jpg",
      category: "Design",
      technologies: ["Figma", "Illustrator", "Photoshop"],
      featured: false,
    },
    {
      id: 4,
      title: "Task Management Dashboard",
      description:
        "A comprehensive project management dashboard with team collaboration features and real-time updates.",
      image: "/project4.jpg",
      category: "Web Development",
      technologies: ["Vue.js", "Express", "PostgreSQL", "Socket.io"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: false,
    },
    {
      id: 5,
      title: "Fitness Tracking App",
      description:
        "A mobile fitness application with workout tracking, nutrition planning, and social features.",
      image: "/project5.jpg",
      category: "Mobile App",
      technologies: ["Flutter", "Dart", "Firebase"],
      liveUrl: "https://example.com",
      featured: false,
    },
    {
      id: 6,
      title: "Restaurant Website",
      description:
        "A beautiful restaurant website with online reservation system and menu management.",
      image: "/project6.jpg",
      category: "Web Development",
      technologies: ["Next.js", "Sanity CMS", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: false,
    },
  ];

  const categories = ["All", "Web Development", "Mobile App", "Design"];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  const handleProjectClick = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  const handleCloseDialog = () => {
    setSelectedProject(null);
  };

  return (
    <Box
      id="portfolio"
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
            Portfolio
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: "1.125rem",
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.6,
              mb: 4,
            }}
          >
            Here's a selection of my recent work. Each project represents a
            unique challenge and showcases different aspects of my skills and
            creativity.
          </Typography>

          {/* Filter Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "contained" : "outlined"}
                onClick={() => setFilter(category)}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  textTransform: "none",
                  fontWeight: 500,
                }}
              >
                {category}
              </Button>
            ))}
          </Box>
        </Box>

        {/* Projects Grid */}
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
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              sx={{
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
                  "& .project-overlay": {
                    opacity: 1,
                  },
                },
              }}
              onClick={() => handleProjectClick(project)}
            >
              {/* Featured Badge */}
              {project.featured && (
                <Chip
                  label="Featured"
                  color="primary"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    zIndex: 2,
                    fontWeight: 600,
                  }}
                />
              )}

              {/* Project Image */}
              <Box sx={{ position: "relative", height: 200 }}>
                <CardMedia
                  component="div"
                  sx={{
                    height: "100%",
                    backgroundColor: "grey.200",
                    backgroundImage: `linear-gradient(45deg, ${
                      project.category === "Web Development"
                        ? "#FF6B35"
                        : project.category === "Mobile App"
                        ? "#2196F3"
                        : "#9C27B0"
                    }, ${
                      project.category === "Web Development"
                        ? "#F7931E"
                        : project.category === "Mobile App"
                        ? "#64B5F6"
                        : "#BA68C8"
                    })`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h4" color="white" fontWeight="bold">
                    {project.title
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </Typography>
                </CardMedia>

                {/* Hover Overlay */}
                <Box
                  className="project-overlay"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0,0,0,0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.3s ease-in-out",
                  }}
                >
                  <Typography variant="h6" color="white" fontWeight="bold">
                    View Details
                  </Typography>
                </Box>
              </Box>

              {/* Project Content */}
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {project.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2, lineHeight: 1.5 }}
                >
                  {project.description.length > 100
                    ? `${project.description.substring(0, 100)}...`
                    : project.description}
                </Typography>

                {/* Technologies */}
                <Box
                  sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}
                >
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <Chip
                      key={index}
                      label={tech}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: "0.75rem" }}
                    />
                  ))}
                  {project.technologies.length > 3 && (
                    <Chip
                      label={`+${project.technologies.length - 3}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: "0.75rem" }}
                    />
                  )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: "flex", gap: 1 }}>
                  {project.liveUrl && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.liveUrl, "_blank");
                      }}
                      sx={{ color: "primary.main" }}
                    >
                      <Launch fontSize="small" />
                    </IconButton>
                  )}
                  {project.githubUrl && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.githubUrl, "_blank");
                      }}
                      sx={{ color: "text.secondary" }}
                    >
                      <GitHub fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* View All Projects Button */}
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
            View All Projects
          </Button>
        </Box>
      </Container>

      {/* Project Detail Dialog */}
      <Dialog
        open={!!selectedProject}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedProject && (
          <>
            <DialogContent sx={{ p: 0 }}>
              {/* Project Image */}
              <Box sx={{ height: 300, position: "relative" }}>
                <CardMedia
                  component="div"
                  sx={{
                    height: "100%",
                    backgroundColor: "grey.200",
                    backgroundImage: `linear-gradient(45deg, ${
                      selectedProject.category === "Web Development"
                        ? "#FF6B35"
                        : selectedProject.category === "Mobile App"
                        ? "#2196F3"
                        : "#9C27B0"
                    }, ${
                      selectedProject.category === "Web Development"
                        ? "#F7931E"
                        : selectedProject.category === "Mobile App"
                        ? "#64B5F6"
                        : "#BA68C8"
                    })`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h2" color="white" fontWeight="bold">
                    {selectedProject.title
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </Typography>
                </CardMedia>
                <IconButton
                  onClick={handleCloseDialog}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "rgba(0,0,0,0.7)",
                    },
                  }}
                >
                  <Close />
                </IconButton>
              </Box>

              {/* Project Details */}
              <Box sx={{ p: 4 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  {selectedProject.title}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3, lineHeight: 1.6 }}
                >
                  {selectedProject.description}
                </Typography>

                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Technologies Used:
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                  {selectedProject.technologies.map((tech, index) => (
                    <Chip
                      key={index}
                      label={tech}
                      variant="outlined"
                      sx={{
                        borderColor: "primary.main",
                        color: "primary.main",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 0 }}>
              {selectedProject.liveUrl && (
                <Button
                  variant="contained"
                  startIcon={<Launch />}
                  onClick={() => window.open(selectedProject.liveUrl, "_blank")}
                >
                  View Live
                </Button>
              )}
              {selectedProject.githubUrl && (
                <Button
                  variant="outlined"
                  startIcon={<GitHub />}
                  onClick={() =>
                    window.open(selectedProject.githubUrl, "_blank")
                  }
                >
                  View Code
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Portfolio;
