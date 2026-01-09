import { type ReactNode, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./DashboardContainer.css";
import { UsersService } from "../../services/usersService";
import { resolveImage } from "../../utilities/utilities";
import SearchIcon from "@mui/icons-material/Search";

type Props = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
};

type User = {
  username: string;
  avatar?: string;
};

const DashboardContainer = ({ title, subtitle, children }: Props) => {
  const navigate = useNavigate();

  const isAuthenticated = !!localStorage.getItem("access_token");
  const [user, setUser] = useState<User | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      UsersService.getCurrentUser()
        .then(setUser)
        .catch(() => {
          localStorage.removeItem("access_token");
          navigate("/login");
        });
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  const goToProfile = () => {
    if (!user) return;
    setOpenMenu(false);
    navigate(`/profile/${user.username}/edit`);
  };

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="logo-area">
          <Link to="/dashboard/daily-comparison">
            <img src="/images/logo/logo1.png" alt="Logo" />
          </Link>
        </div>

        <div className="center-area">
          <div className="search-bar">
            <input
              type="text"
              placeholder="What are you looking for?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
              <SearchIcon fontSize="small" />
            </button>
          </div>
        </div>

        <div className="header-actions">
          {!isAuthenticated ? (
            <>
              <Link to="/signup">Sign up</Link>
              <Link to="/login">Log in</Link>
            </>
          ) : (
            <div className="profile-menu">
              <div
                className="avatar"
                onClick={() => setOpenMenu(prev => !prev)}
              >
                <img
                  src={resolveImage(user?.avatar) || "/images/avatar/default.png"}
                  alt="Avatar"
                  height={36}
                />
              </div>

              {openMenu && (
                <div className="dropdown">
                  <button onClick={goToProfile}>Profile</button>
                  <button onClick={handleLogout}>Log out</button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {title && (
        <div className="dashboard-subheader">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}

      <main className="dashboard-content">{children}</main>
    </div>
  );
};

export default DashboardContainer;
