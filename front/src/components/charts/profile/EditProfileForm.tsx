import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { UsersService } from "../../../services/usersService";
import { useNavigate } from "react-router-dom";
import { resolveImage } from "../../../utilities/utilities";

type FormState = {
  username: string;
  email: string;
  bio: string;
};

export default function EditProfileForm() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<FormState>({
    username: "",
    email: "",
    bio: "",
  });

  const [preview, setPreview] = useState<string>("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await UsersService.getCurrentUser();

        setForm({
          username: user.username ?? "",
          email: user.email ?? "",
          bio: user.bio ?? "",
        });

        setPreview(resolveImage(user.avatar) || "/images/avatar/default.png");
      } catch (err) {
        navigate("/login");
      } finally {
        setLoadingUser(false);
      }
    };

    loadUser();
  }, [navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleChangeImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Solo imágenes");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Máx 2MB");
      return;
    }

    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (avatarFile) {
        await UsersService.uploadAvatar(avatarFile);
      }
      await UsersService.updateProfile(form);

      alert("Perfil actualizado correctamente ✅");
    } catch (err) {
      alert("Error al actualizar el perfil");
    } finally {
      setLoading(false);
    }
  };

  if (loadingUser) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ px: { xs: 2, sm: 4 }, py: { xs: 3, sm: 6 } }}>
      <Card sx={{ maxWidth: 420, mx: "auto", borderRadius: 4 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center" mb={4}>
            <Avatar
              src={preview}
              sx={{ width: 72, height: 72 }}
            />

            <Box>
              <Typography fontWeight={600}>
                Foto de perfil
              </Typography>
              <Typography variant="body2" color="text.secondary">
                JPG, PNG · máx 2MB
              </Typography>

              <Button
                variant="text"
                size="small"
                sx={{ px: 0, mt: 0.5 }}
                onClick={handleChangeImage}
              >
                Cambiar imagen
              </Button>
            </Box>
          </Stack>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileSelected}
          />

          <Stack spacing={2}>
            <TextField
              label="Username"
              name="username"
              value={form.username}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              multiline
              rows={4}
              fullWidth
            />

            <Button
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 2 }}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Guardando..." : "Guardar cambios"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
