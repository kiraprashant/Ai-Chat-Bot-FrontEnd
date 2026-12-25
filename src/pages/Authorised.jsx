
import React from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Stack,
} from "@mui/material";
import { useSelector } from "react-redux";


// import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
// import LoginRoundedIcon from "@mui/icons-material/LoginRounded";

const Unauthorized = () => {
    const { User, Loading, IsAuthenticated } = useSelector(
        (state) => state.UserData
      );

      console.log("User :" , User)
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#050412",
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            textAlign: "center",
            bgcolor: "#111827",
            border: "1px solid #1f2937",
            borderRadius: 4,
          }}
        >
          <Stack alignItems="center" spacing={3}>
            <Box
              sx={{
                width: 90,
                height: 90,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                bgcolor: "rgba(139, 92, 246, 0.12)",
                border: "1px solid rgba(139, 92, 246, 0.25)",
              }}
            >
              {/* <LockOutlinedIcon
                sx={{ fontSize: 42, color: "#a78bfa" }}
              /> */}
            </Box>

            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                color="#ffffff"
                gutterBottom
              >
                Authentication Required
              </Typography>

              <Typography
                sx={{
                  color: "#9ca3af",
                  lineHeight: 1.8,
                  fontSize: 15,
                }}
              >
                You are not authorized to access this service.
                Please sign in to your account to continue and
                enjoy all available services.
              </Typography>
            </Box>

            <Button
              variant="contained"
            //   endIcon={<LoginRoundedIcon />}
              onClick={() => (window.location.href = "/login")}
              sx={{
                px: 4,
                py: 1.3,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                bgcolor: "#7c3aed",
                "&:hover": {
                  bgcolor: "#6d28d9",
                },
              }}
            >
              Sign In
            </Button>

            <Typography
              variant="caption"
              sx={{ color: "#6b7280" }}
            >
              Secure access to your account
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Unauthorized;
