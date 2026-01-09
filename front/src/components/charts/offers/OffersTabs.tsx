import { useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import OffersGrid from "./OffersGrid";
import type { Deal } from "../../../types/deal";

interface OffersTabsProps {
  offers: Deal[];
}

export default function OffersTabs({ offers }: OffersTabsProps) {
  const [tab, setTab] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const safeOffers: Deal[] = Array.isArray(offers) ? offers : [];

  const mostVoted = [...safeOffers].sort((a, b) => b.heat - a.heat);
  const featured = safeOffers.filter((offer) => offer.isFeatured);
  const newest = [...safeOffers].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );

  const tabContent: Deal[][] = [mostVoted, featured, newest];

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={tab}
        onChange={handleChange}
        sx={{
          mb: 2,
          borderBottom: "1px solid #eee",
          width: "100%",
          display: "flex",

          "& .MuiTabs-flexContainer": {
            gap: "24px",
          },

          "& .MuiTab-root": {
            textTransform: "none",
            fontSize: "18px",
            fontWeight: 600,
            color: "#0d0d21",
            minHeight: "44px",
            padding: "6px 16px",
            borderRadius: "24px",
          },

          "& .Mui-selected": {
            backgroundColor: "#f5f5f5",
            color: "#000",
          },

          "& .MuiTabs-indicator": {
            display: "none",
          },
        }}
      >
        <Tab label="Más votados" />
        <Tab label="Destacados" />
        <Tab label="Nuevos" />
      </Tabs>

      <OffersGrid offers={tabContent[tab] ?? []} />
    </Box>
  );
}
