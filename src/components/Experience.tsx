"use client";
import React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Avatar,
  Grid,
} from "@mui/material";
import {
  Work,
  CalendarToday,
  LocationOn,
  TrendingUp,
} from "@mui/icons-material";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  companyLogo?: string;
}

const Experience: React.FC = () => {
  const experienceData: ExperienceItem[] = [
    {
      company: "Dribbble",
      position: "Lead Web Designer",
      period: "2020 - Present",
      location: "Remote",
      description:
        "Leading the design team in creating innovative web experiences for millions of users. Responsible for design system development and cross-functional collaboration.",
      achievements: [
        "Increased user engagement by 40%",
        "Led redesign of main platform",
        "Mentored 5 junior designers",
        "Implemented design system used across 10+ products",
      ],
      technologies: [
        "Figma",
        "React",
        "TypeScript",
        "Design Systems",
        "User Research",
      ],
    },
    {
      company: "Dribbble",
      position: "Senior Web Designer",
      period: "2018 - 2020",
      location: "San Francisco, CA",
      description:
        "Developed and maintained multiple client websites and web applications. Collaborated with cross-functional teams to deliver high-quality digital solutions.",
      achievements: [
        "Delivered 25+ successful projects",
        "Improved website performance by 60%",
        "Established coding standards for team",
        "Reduced development time by 30%",
      ],
      technologies: ["JavaScript", "React", "Node.js", "MongoDB", "AWS"],
    },
    {
      company: "Dribbble",
      position: "Junior Web Designer",
      period: "2016 - 2018",
      location: "New York, NY",
      description:
        "Started my career as a junior developer, learning modern web technologies and contributing to various client projects under senior developer guidance.",
      achievements: [
        "Completed 15+ client projects",
        "Learned 5 new programming languages",
        "Contributed to open source projects",
        'Received "Rising Star" award',
      ],
      technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PHP", "MySQL"],
    },
  ];

  return (
    <Box
      id="experience"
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
            Experience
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
            My professional journey has been filled with exciting challenges and
            opportunities to grow as a designer and developer, working with
            amazing teams and clients.
          </Typography>
        </Box>

        {/* Experience Cards Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 4,
            mb: 6,
          }}
        >
          {experienceData.map((item, index) => (
            <Box key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: (theme) =>
                      theme.palette.mode === "light"
                        ? "0 12px 30px rgba(0,0,0,0.15)"
                        : "0 12px 30px rgba(0,0,0,0.4)",
                  },
                }}
              >
                {/* Company Header */}
                <Box
                  sx={{
                    background: "linear-gradient(135deg, #FF6B35, #F7931E)",
                    p: 3,
                    color: "white",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: -50,
                      right: -50,
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        backgroundColor: "rgba(255,255,255,0.2)",
                        mr: 2,
                      }}
                    >
                      <Work sx={{ color: "white" }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {item.company}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        {item.position}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarToday sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2">{item.period}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2">{item.location}</Typography>
                    </Box>
                  </Box>
                </Box>

                <CardContent
                  sx={{
                    p: 3,
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Description */}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3, lineHeight: 1.6 }}
                  >
                    {item.description}
                  </Typography>

                  {/* Key Achievements */}
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <TrendingUp
                        sx={{ color: "primary.main", mr: 1, fontSize: 20 }}
                      />
                      <Typography variant="subtitle2" fontWeight="bold">
                        Key Achievements
                      </Typography>
                    </Box>
                    <Box sx={{ pl: 2 }}>
                      {item.achievements
                        .slice(0, 3)
                        .map((achievement, achievementIndex) => (
                          <Box
                            key={achievementIndex}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              mb: 1,
                            }}
                          >
                            <Box
                              sx={{
                                width: 4,
                                height: 4,
                                borderRadius: "50%",
                                backgroundColor: "primary.main",
                                mt: 1,
                                mr: 1,
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ fontSize: "0.875rem" }}
                            >
                              {achievement}
                            </Typography>
                          </Box>
                        ))}
                      {item.achievements.length > 3 && (
                        <Typography
                          variant="caption"
                          color="primary.main"
                          sx={{ pl: 1 }}
                        >
                          +{item.achievements.length - 3} more achievements
                        </Typography>
                      )}
                    </Box>
                  </Box>

                  {/* Technologies */}
                  <Box sx={{ mt: "auto" }}>
                    <Typography
                      variant="subtitle2"
                      fontWeight="bold"
                      gutterBottom
                    >
                      Technologies:
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {item.technologies.slice(0, 4).map((tech, techIndex) => (
                        <Chip
                          key={techIndex}
                          label={tech}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: "primary.main",
                            color: "primary.main",
                            fontSize: "0.75rem",
                            height: 24,
                          }}
                        />
                      ))}
                      {item.technologies.length > 4 && (
                        <Chip
                          label={`+${item.technologies.length - 4}`}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: "text.secondary",
                            color: "text.secondary",
                            fontSize: "0.75rem",
                            height: 24,
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>

        {/* Call to Action */}
        <Box
          sx={{
            textAlign: "center",
            p: 4,
            backgroundColor: "background.paper",
            borderRadius: 3,
            border: 1,
            borderColor: "divider",
          }}
        >
          <Work sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Ready to Work Together?
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: "600px", mx: "auto", lineHeight: 1.6 }}
          >
            I'm always excited to take on new challenges and collaborate with
            amazing teams. Let's discuss how my experience can contribute to
            your next project.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
