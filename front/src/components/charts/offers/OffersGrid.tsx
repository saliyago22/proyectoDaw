import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import { Link } from "react-router-dom";
import type { Deal } from "../../../types/deal";

interface OffersGridProps {
  offers: Deal[];
}

export default function OffersGrid({ offers }: OffersGridProps) {
  const safeOffers = Array.isArray(offers) ? offers : [];
  const API_URL = "http://127.0.0.1:8000";

  return (
    <Grid
      container
      spacing={2}
      justifyContent={safeOffers.length === 1 ? "flex-start" : "center"}
      sx={{ width: "100%", margin: 0, marginTop: "20px" }}
    >
      {safeOffers.map((deal) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          key={deal.id}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          {/* === LINK A DETALLE === */}
          <Link
            to={`/product/${deal.id}`}
            style={{ textDecoration: "none", width: "100%" }}
          >
            <Card
              sx={{
                maxWidth: 380,
                width: "100%",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                borderRadius: "18px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                overflow: "hidden",
                transition: "0.2s",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={`${API_URL}${deal.image}`}
                alt={deal.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/default.jpg";
                }}
                sx={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                  backgroundColor: "#f5f5f5",
                }}
              />

              <CardContent
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    minHeight: "48px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {deal.title}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "18px" }}>
                    €{deal.priceCurrent}
                  </Typography>

                  {deal.priceOld && (
                    <Typography
                      sx={{
                        textDecoration: "line-through",
                        color: "#777",
                      }}
                    >
                      €{deal.priceOld}
                    </Typography>
                  )}
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: "auto",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Avatar
                      src={`${API_URL}${deal.author.avatar}`}
                      alt={deal.author.username}
                    />
                    <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                      {deal.author.username}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "#d33",
                    }}
                  >
                    <WhatshotIcon sx={{ fontSize: 20 }} />
                    <Typography sx={{ fontWeight: 600 }}>
                      {deal.heat}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Link>
        </Grid>
      ))}
    </Grid>
  );
}
