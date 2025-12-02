"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  Snackbar,
} from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  Send,
  CheckCircle,
} from "@mui/icons-material";

interface ContactInfo {
  icon: React.ElementType;
  title: string;
  value: string;
  href?: string;
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const contactInfo: ContactInfo[] = [
    {
      icon: Email,
      title: "Email",
      value: "hello@johndoe.com",
      href: "mailto:hello@johndoe.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: LocationOn,
      title: "Address",
      value: "New York, NY 10001",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <Box
      id="contact"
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
            Get In Touch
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
            Have a project in mind or just want to chat? I'd love to hear from
            you. Send me a message and I'll respond as soon as possible.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: 6,
            alignItems: "start",
          }}
        >
          {/* Contact Information */}
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Let's Message
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, lineHeight: 1.6 }}
            >
              I'm always open to discussing new opportunities, creative
              projects, or potential partnerships. Feel free to reach out
              through any of the channels below.
            </Typography>

            {/* Contact Info Cards */}
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}
            >
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  component={info.href ? "a" : "div"}
                  href={info.href}
                  sx={{
                    textDecoration: "none",
                    color: "inherit",
                    transition: "all 0.3s ease-in-out",
                    cursor: info.href ? "pointer" : "default",
                    "&:hover": info.href
                      ? {
                          transform: "translateX(8px)",
                          boxShadow: (theme) =>
                            theme.palette.mode === "light"
                              ? "0 4px 12px rgba(0,0,0,0.1)"
                              : "0 4px 12px rgba(0,0,0,0.3)",
                        }
                      : {},
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "50%",
                          backgroundColor: "primary.main",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mr: 2,
                        }}
                      >
                        <info.icon sx={{ color: "white", fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="h6" fontWeight="bold">
                          {info.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {info.value}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            {/* Additional Info */}
            <Box
              sx={{
                p: 3,
                backgroundColor: "primary.main",
                borderRadius: 2,
                color: "white",
              }}
            >
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Response Time
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                I typically respond to all inquiries within 24 hours. For urgent
                matters, feel free to call me directly.
              </Typography>
            </Box>
          </Box>

          {/* Contact Form */}
          <Card>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Send Message
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Fill out the form below and I'll get back to you as soon as
                possible.
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <Box sx={{ display: "grid", gap: 3 }}>
                  {/* Name Field */}
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    variant="outlined"
                  />

                  {/* Email Field */}
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    variant="outlined"
                  />

                  {/* Subject Field */}
                  <TextField
                    fullWidth
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    variant="outlined"
                  />

                  {/* Message Field */}
                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    variant="outlined"
                    placeholder="Tell me about your project..."
                  />

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    startIcon={isSubmitting ? <CheckCircle /> : <Send />}
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: 600,
                      textTransform: "none",
                    }}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 8,
            pt: 4,
            borderTop: 1,
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2023 John Doe. All rights reserved.
          </Typography>
        </Box>
      </Container>

      {/* Success Snackbar */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={6000}
        onClose={handleCloseSuccess}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSuccess}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Message sent successfully! I'll get back to you soon.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactForm;
