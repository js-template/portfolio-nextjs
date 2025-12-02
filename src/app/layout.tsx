import * as React from "react";
import Box from "@mui/material/Box";
import ThemeRegistry from "@/components/ThemeRegistry/ThemeRegistry";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";

export const metadata = {
  title: "Portfolio - John Doe",
  description: "I design products that delight and inspire people.",
};

const LEFT_SIDEBAR_WIDTH = 280;
const RIGHT_SIDEBAR_WIDTH = 240;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeRegistry>
          <Box sx={{ display: "flex", minHeight: "100vh" }}>
            {/* Left Sidebar */}
            <LeftSidebar />

            {/* Main Content Area */}
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                ml: `${LEFT_SIDEBAR_WIDTH}px`,
                mr: `${RIGHT_SIDEBAR_WIDTH}px`,
                backgroundColor: "background.default",
                minHeight: "100vh",
                position: "relative",
                // Responsive adjustments
                "@media (max-width: 1024px)": {
                  mr: 0,
                },
                "@media (max-width: 768px)": {
                  ml: 0,
                  mr: 0,
                },
              }}
            >
              {children}
            </Box>

            {/* Right Sidebar */}
            <Box
              sx={{
                "@media (max-width: 1024px)": {
                  display: "none",
                },
              }}
            >
              <RightSidebar />
            </Box>
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
