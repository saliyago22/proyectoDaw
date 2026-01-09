import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Divider,
} from "@mui/material";
import DashboardContainer from "../components/layout/DashboardContainer";
import { DealsService } from "../services/dealsService";
import type { Deal } from "../types/deal";
import OffersGrid from "../components/charts/offers/OffersGrid";

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";

  const [results, setResults] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    DealsService.search({ q: query })
      .then(setResults)
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <DashboardContainer>
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 2, sm: 3 },
          py: 3,
        }}
      >
        {/* HEADER */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 1 }}
          >
            Resultados de búsqueda
          </Typography>

          <Typography color="text.secondary">
            Mostrando resultados para{" "}
            <strong>&quot;{query}&quot;</strong>
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* ESTADOS */}
        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 6,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        {!loading && results.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              mt: 6,
              color: "text.secondary",
            }}
          >
            <Typography variant="h6" sx={{ mb: 1 }}>
              No se encontraron resultados
            </Typography>
            <Typography fontSize={14}>
              Prueba con otro término de búsqueda.
            </Typography>
          </Box>
        )}

        {!loading && results.length > 0 && (
          <>
            <Typography
              fontSize={14}
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              {results.length} resultado
              {results.length !== 1 && "s"} encontrado
              {results.length !== 1 && "s"}
            </Typography>

            <OffersGrid offers={results} />
          </>
        )}
      </Box>
    </DashboardContainer>
  );
}
