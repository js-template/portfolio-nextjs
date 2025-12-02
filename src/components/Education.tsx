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
import { School, CalendarToday, LocationOn } from "@mui/icons-material";

interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  description: string;
  achievements?: string[];
}

const Education: React.FC = () => {
  const educationData: EducationItem[] = [
    {
      institution: "University of Toronto",
      degree: "Certificate of web training",
      field: "Computer Science",
      period: "2015 - 2017",
      location: "Toronto, Canada",
      description:
        "Focused on web development, user interface design, and modern programming practices. Completed comprehensive training in full-stack development.",
      achievements: [
        "Dean's List",
        "Web Development Certificate",
        "UI/UX Specialization",
      ],
    },
    {
      institution: "University of Toronto",
      degree: "Certificate of web training",
      field: "Computer Science",
      period: "2015 - 2017",
      location: "Toronto, Canada",
      description:
        "Advanced coursework in software engineering principles, database design, and system architecture.",
      achievements: ["Graduated Magna Cum Laude", "Outstanding Student Award"],
    },
    {
      institution: "University of Toronto",
      degree: "Certificate of web training",
      field: "Computer Science",
      period: "2015 - 2017",
      location: "Toronto, Canada",
      description:
        "Comprehensive foundation in computer science fundamentals, mathematics, and programming languages.",
      achievements: ["Honor Roll", "Programming Competition Winner"],
    },
  ];

  return (
    <Box
      id="education"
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
            Education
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
            My educational journey has provided me with a strong foundation in
            technology and design, shaping my approach to creating innovative
            digital solutions.
          </Typography>
        </Box>

        {/* Education Timeline */}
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

          {educationData.map((item, index) => (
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
                  borderColor: "background.paper",
                  zIndex: 2,
                }}
              />

              {/* Education Card */}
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
                    {/* Institution Header */}
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <School sx={{ color: "primary.main", mr: 1 }} />
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        color="primary.main"
                      >
                        {item.institution}
                      </Typography>
                    </Box>

                    {/* Degree and Field */}
                    <Typography
                      variant="h6"
                      fontWeight="600"
                      gutterBottom
                      sx={{ mb: 1 }}
                    >
                      {item.degree}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {item.field}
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
                      sx={{ mb: 2, lineHeight: 1.6 }}
                    >
                      {item.description}
                    </Typography>

                    {/* Achievements */}
                    {item.achievements && (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {item.achievements.map(
                          (achievement, achievementIndex) => (
                            <Chip
                              key={achievementIndex}
                              label={achievement}
                              size="small"
                              variant="outlined"
                              sx={{
                                borderColor: "primary.main",
                                color: "primary.main",
                                fontSize: "0.75rem",
                              }}
                            />
                          )
                        )}
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Additional Info */}
        <Box
          sx={{
            mt: 6,
            p: 4,
            backgroundColor: "background.default",
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Continuous Learning
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: "600px", mx: "auto", lineHeight: 1.6 }}
          >
            I believe in lifelong learning and continuously update my skills
            through online courses, workshops, and industry conferences to stay
            current with the latest technologies and trends.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Education;
