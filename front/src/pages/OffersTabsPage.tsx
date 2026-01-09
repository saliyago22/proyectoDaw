import React, { useEffect, useState } from "react";
import DashboardContainer from "../components/layout/DashboardContainer";
import OffersTabs from "../components/charts/offers/OffersTabs";
import { DealsService } from "../services/dealsService";
import type { Deal } from "../types/deal";
import CharlieChatbot from "../components/charts/chatbot/CharlieChatbot";

const OffersTabsPage: React.FC = () => {
  const [offers, setOffers] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const data = await DealsService.getAll();
        setOffers(data);
      } catch (err) {
        setError("Error cargando ofertas");
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  if (loading) {
    return (
      <DashboardContainer>
        <p>Cargando ofertas...</p>
      </DashboardContainer>
    );
  }

  if (error) {
    return (
      <DashboardContainer>
        <p>{error}</p>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          marginTop: "20px",
        }}
      >
        <OffersTabs offers={offers} />
      </div>
      <CharlieChatbot />

    </DashboardContainer>
  );
};

export default OffersTabsPage;
