import { useParams } from "react-router-dom";
import { Box, Typography, Avatar, Button, Grid, } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import DoneIcon from "@mui/icons-material/Done";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation } from "swiper/modules";
import DashboardContainer from "../components/layout/DashboardContainer";
import { DealsService } from "../services/dealsService";
import type { DealDetail } from "../types/dealDetail";
import { resolveImage } from "../utilities/utilities";
import { useEffect, useState } from "react";
import CommentsSection from "../components/comments/CommentSection";
import type { Comment } from "../types/comment";
import { Link } from "react-router-dom";


export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<DealDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [commentsSort, setCommentsSort] = useState<"newest" | "top">("newest");
  const [comments, setComments] = useState<Comment[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [likes, setLikes] = useState(0);
  const [loadingFavorite, setLoadingFavorite] = useState(false);

  const handleToggleFavorite = async () => {
    if (loadingFavorite) return;

    try {
      setLoadingFavorite(true);

      const res = await DealsService.toggleFavorite(product!.id);

      setIsFavorite(res.favorite);
      setLikes(prev => (res.favorite ? prev + 1 : prev - 1));
    } catch (err) {
      alert("Error al marcar favorito");
    } finally {
      setLoadingFavorite(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    const fetchDeal = async () => {
      try {
        const data = await DealsService.getById(Number(id), commentsSort);
        setProduct(data);
        setComments(data.comments);
        setLikes(data.stats.likes);
        setIsFavorite(data.stats.isFavorite ?? false);
      } catch {
        setError("Producto no encontrado");
      } finally {
        setLoading(false);
      }
    };
    fetchDeal();
  }, [id, commentsSort]);

  if (loading) {
    return (
      <DashboardContainer>
        <Typography>Cargando producto...</Typography>
      </DashboardContainer>
    );
  }

  if (error || !product) {
    return (
      <DashboardContainer>
        <Typography>{error}</Typography>
      </DashboardContainer>
    );
  }
  const highlightsArray =
    typeof product.highlights === "string"
      ? product.highlights
        .split(/\r?\n|,/)
        .map(h => h.trim())
        .filter(Boolean)
      : product.highlights ?? [];

  const overviewArray =
    typeof product.overview === "string"
      ? product.overview
        .split(/\r?\n/)
        .map(o => o.trim())
        .filter(Boolean)
      : product.overview ?? [];


  return (
    <DashboardContainer>
      <Box sx={{ bgcolor: "#f5f5f5" }}>
        <Box sx={{ width: 1200, mx: "auto", px: 3, pt: 4, }} >
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, maxWidth: 900, }} >
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#1a1a1a" }} >
                {product.title}
              </Typography>
            </Box>

            <Typography sx={{ fontSize: 18, color: "#555", mt: 1.5, maxWidth: 900, lineHeight: 1.7, mb: 2, }} >
              {product.description}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, }} >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Link
                  to={`/dashboard/perfil/${product.author.username}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    textDecoration: "none",
                  }}
                >
                  <Avatar
                    src={resolveImage(product.author.avatar)}
                    sx={{
                      width: 38,
                      height: 38,
                      cursor: "pointer",
                    }}
                  />

                  <Typography
                    sx={{
                      color: "#222",
                      fontWeight: 500,
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    {product.author.username}
                  </Typography>
                </Link>

                <Typography sx={{ color: "#222", fontWeight: 500 }}>
                  {product.author.username}
                </Typography>
                <Typography sx={{ color: "#bbb" }}>›</Typography>
                <Typography sx={{ color: "#444" }}>
                  {product.category}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 2, ml: "auto", }} >
                <Box
                  onClick={handleToggleFavorite}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: "#ffffff",
                    px: 2,
                    py: 0.8,
                    borderRadius: "12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    cursor: "pointer",
                    transition: "0.2s",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                >
                  <FavoriteBorderIcon
                    sx={{
                      color: isFavorite ? "#ef4444" : "#aaa",
                      transition: "0.2s",
                    }}
                  />
                  <Typography sx={{ fontWeight: 600 }}>
                    {likes}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "#ffffff", px: 2, py: 0.8, borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", }} >
                  <ChatBubbleOutlineIcon sx={{ color: "#3b82f6" }} />
                  <Typography sx={{ fontWeight: 600 }}>
                    {product.stats.comments}
                  </Typography>
                </Box>
              </Box>

              <Button
                component="a"
                href={product.product_url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                sx={{
                  bgcolor: "#2563eb",
                  px: 5,
                  py: 1.4,
                  borderRadius: "40px",
                  fontSize: 16,
                  fontWeight: 700,
                  textTransform: "none",
                  boxShadow: "0 8px 20px rgba(37,99,235,0.3)",
                  "&:hover": { bgcolor: "#1d4ed8" },
                }}
              >
                View Product • €{product.priceCurrent}
              </Button>

            </Box>
          </Box>

          <Box sx={{ maxWidth: "80%", mx: "auto", borderRadius: "20px", overflow: "hidden", position: "relative", boxShadow: "0 12px 30px rgba(0,0,0,0.12)", mb: 6, bgcolor: "#fff", }} >
            <Swiper modules={[Navigation, EffectFade]} navigation={{ nextEl: ".nextBtn", prevEl: ".prevBtn" }} effect="fade" fadeEffect={{ crossFade: true }} loop style={{ width: "100%", height: "350px" }} >
              {product.previewImages.map((img, index) => (
                <SwiperSlide key={index} style={{ width: "100%", height: "350px" }} >
                  <img src={resolveImage(img)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", }} />
                </SwiperSlide>
              ))}
            </Swiper>

            <Box className="prevBtn" sx={{ position: "absolute", top: "50%", left: 14, transform: "translateY(-50%)", width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", bgcolor: "rgba(255,255,255,0.9)", cursor: "pointer", fontSize: 24, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", }} >
              ❮
            </Box>

            <Box className="nextBtn" sx={{ position: "absolute", top: "50%", right: 14, transform: "translateY(-50%)", width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", bgcolor: "rgba(255,255,255,0.9)", cursor: "pointer", fontSize: 24, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", }} >
              ❯
            </Box>
          </Box>
          <Box sx={{ p: 4, bgcolor: "#ffffff", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.08)", mb: 6, }} >
            <Typography sx={{ fontSize: 24, fontWeight: 700, mb: 3 }}>
              What You Will Get
            </Typography>
            {highlightsArray.map((h, index) => (
              <Box
                key={index}
                sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}
              >
                <DoneIcon sx={{ color: "#22c55e" }} />
                <Typography sx={{ color: "#444" }}>{h}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ mb: 8 }}>
            <Typography sx={{ fontSize: 26, fontWeight: 700, mb: 3 }}>
              Overview
            </Typography>
            {overviewArray.map((text, index) => (
              <Typography
                key={index}
                sx={{ mb: 2, lineHeight: 1.8, color: "#555" }}
              >
                {text}
              </Typography>
            ))}

          </Box>
          <CommentsSection comments={comments} setComments={setComments} dealId={product.id} sort={commentsSort} onChangeSort={setCommentsSort} />
        </Box>
      </Box>
    </DashboardContainer>
  );
}
