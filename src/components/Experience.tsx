"use client";
import React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import { Work, CalendarToday, LocationOn, Business } from "@mui/icons-material";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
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
      position: "Lead Web Designer",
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
      position: "Lead Web Designer",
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

        {/* Experience Timeline */}
        <Box sx={{ position: "relative", maxWidth: "800px", mx: "auto" }}>
          {/* Timeline Line */}
          <Box
            sx={{
              position: "absolute",
              left: { xs: "20px", md: "50%" },
              top: 0,
              bottom: 0,
              width: 2,
              backgroundColor: "primary.main",
              transform: { md: "translateX(-50%)" },
              zIndex: 1,
            }}
          />

          {experienceData.map((item, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                mb: 4,
                display: "flex",
                flexDirection: {
                  xs: "row",
                  md: index % 2 === 0 ? "row" : "row-reverse",
                },
                alignItems: "center",
              }}
            >
              {/* Timeline Dot */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: "12px", md: "50%" },
                  transform: { md: "translateX(-50%)" },
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  backgroundColor: "primary.main",
                  border: 3,
                  borderColor: "background.default",
                  zIndex: 2,
                }}
              />

              {/* Experience Card */}
              <Box
                sx={{
                  flex: 1,
                  ml: { xs: 6, md: index % 2 === 0 ? 0 : 4 },
                  mr: { xs: 0, md: index % 2 === 0 ? 4 : 0 },
                  maxWidth: { md: "calc(50% - 2rem)" },
                }}
              >
                <Card
                  sx={{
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
                  <CardContent sx={{ p: 3 }}>
                    {/* Company Header */}
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Business sx={{ color: "primary.main", mr: 1 }} />
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        color="primary.main"
                      >
                        {item.company}
                      </Typography>
                    </Box>

                    {/* Position */}
                    <Typography
                      variant="h6"
                      fontWeight="600"
                      gutterBottom
                      sx={{ mb: 1 }}
                    >
                      {item.position}
                    </Typography>

                    {/* Period and Location */}
                    <Box
                      sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <CalendarToday
                          sx={{
                            fontSize: 16,
                            mr: 0.5,
                            color: "text.secondary",
                          }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {item.period}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <LocationOn
                          sx={{
                            fontSize: 16,
                            mr: 0.5,
                            color: "text.secondary",
                          }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {item.location}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 3, lineHeight: 1.6 }}
                    >
                      {item.description}
                    </Typography>

                    {/* Achievements */}
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="subtitle2"
                        fontWeight="bold"
                        gutterBottom
                      >
                        Key Achievements:
                      </Typography>
                      {item.achievements.map(
                        (achievement, achievementIndex) => (
                          <Box
                            key={achievementIndex}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              mb: 0.5,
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
                            <Typography variant="body2" color="text.secondary">
                              {achievement}
                            </Typography>
                          </Box>
                        )
                      )}
                    </Box>

                    {/* Technologies */}
                    <Box>
                      <Typography
                        variant="subtitle2"
                        fontWeight="bold"
                        gutterBottom
                      >
                        Technologies:
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {item.technologies.map((tech, techIndex) => (
                          <Chip
                            key={techIndex}
                            label={tech}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: "primary.main",
                              color: "primary.main",
                              fontSize: "0.75rem",
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Call to Action */}
        <Box
          sx={{
            mt: 6,
            p: 4,
            backgroundColor: "background.paper",
            borderRadius: 3,
            textAlign: "center",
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
