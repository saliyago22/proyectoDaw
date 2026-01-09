import { Link, useNavigate } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { resolveImage } from "../../../utilities/utilities";
import { useState } from "react";
import { DealsService } from "../../../services/dealsService";

type Deal = {
  id: number;
  title: string;
  image: string;
  priceCurrent: number;
  priceOld: number;
  discountPercent: number;
};


type ProfileDealsGridProps = {
  deals: Deal[];
  setDeals: React.Dispatch<React.SetStateAction<Deal[]>>;
  isOwner?: boolean;
};
const ProfileDealsGrid = ({ deals, setDeals, isOwner = false }: ProfileDealsGridProps) => {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedDealId, setSelectedDealId] = useState<number | null>(null);

  const open = Boolean(anchorEl);


  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
    dealId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedDealId(dealId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedDealId(null);
  };

  const handleEdit = () => {
    if (selectedDealId) {
      navigate(`/deals/${selectedDealId}/edit`);
    }
    handleMenuClose();
  };

  const handleDelete = async () => {
    if (!selectedDealId) return;

    const confirmDelete = window.confirm(
      "¿Seguro que quieres eliminar esta oferta?"
    );

    if (!confirmDelete) return;

    try {
      await DealsService.delete(selectedDealId);

      setDeals(prev =>
        prev.filter(deal => deal.id !== selectedDealId)
      );
      alert("Eliminado correctamente");
    } catch {
      alert("Eliminado correctamente");
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 24,
      }}
    >
      {/* Añadir nuevo deal*/}
      {isOwner && (
        <div
          onClick={() => navigate("/deals/new")}
          style={{
            border: "2px dashed #333",
            borderRadius: 18,
            minHeight: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            background: "#0f0f0f",
          }}
        >
          <AddIcon sx={{ fontSize: 42, color: "#2d6bff" }} />
        </div>
      )}

      {deals.map((deal) => (
        <div
          key={deal.id}
          style={{
            background: "#111",
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            position: "relative",
          }}
        >
          {isOwner && (
            <IconButton
              onClick={(e) => handleMenuOpen(e, deal.id)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 20,
                color: "#fff",
                bgcolor: "rgba(0,0,0,0.6)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
              }}
            >
              <MoreVertIcon />
            </IconButton>
          )}

          <Link to={`/product/${deal.id}`}>
            <div style={{ position: "relative" }}>
              <img
                src={resolveImage(deal.image)}
                alt={deal.title}
                style={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                }}
              />

              <span
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: "#2d6bff",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                -{deal.discountPercent}%
              </span>
            </div>
          </Link>

          {/* Contenido */}
          <div style={{ padding: 16 }}>
            <h3
              style={{
                fontSize: 15,
                fontWeight: 600,
                marginBottom: 8,
                color: "#fff",
              }}
            >
              {deal.title}
            </h3>

            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ fontWeight: 700, color: "#fff" }}>
                €{deal.priceCurrent}
              </span>
              <span
                style={{
                  textDecoration: "line-through",
                  color: "#777",
                  fontSize: 13,
                }}
              >
                €{deal.priceOld}
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Menu */}
      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        <MenuItem onClick={handleEdit}>
          <EditIcon sx={{ mr: 1 }} /> Editar
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
          <DeleteIcon sx={{ mr: 1 }} /> Eliminar
        </MenuItem>
      </Menu>
    </div>
  );
};

export default ProfileDealsGrid;
