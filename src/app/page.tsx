import * as React from "react";
import Box from "@mui/material/Box";
import HeroBanner from "@/components/HeroBanner";
import MyServices from "@/components/MyServices";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import LatestBlog from "@/components/LatestBlog";
import ContactForm from "@/components/ContactForm";

export default function HomePage() {
  return (
    <Box>
      <HeroBanner />
      <MyServices />
      <Education />
      <Experience />
      <Portfolio />
      <Testimonials />
      <LatestBlog />
      <ContactForm />
    </Box>
  );
}
