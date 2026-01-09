import { useState } from "react";
import { UsersService } from "../../../services/usersService";
import { resolveImage } from "../../../utilities/utilities";
import StatPill from "./StatPill";

type ProfileHeaderProps = {
  profile: {
    username: string;
    avatar: string;
    bio: string;
    stats: {
      followers: number;
      following: number;
      favorites: number;
    };
    deals: any[];
    isFollowing?: boolean;
  };
  isOwner: boolean;
};

const ProfileHeader = ({ profile, isOwner }: ProfileHeaderProps) => {
  const [isFollowing, setIsFollowing] = useState(
    profile.isFollowing ?? false
  );
  const [followers, setFollowers] = useState(
    profile.stats.followers
  );
  const [loadingFollow, setLoadingFollow] = useState(false);

  const handleFollow = async () => {
    if (loadingFollow) return;

    try {
      setLoadingFollow(true);

      const res = await UsersService.toggleFollow(profile.username);

      setIsFollowing(res.following);
      setFollowers(prev =>
        res.following ? prev + 1 : prev - 1
      );
    } catch (err) {
      alert("Error al seguir al usuario");
    } finally {
      setLoadingFollow(false);
    }
  };

  return (
    <div
      style={{
        padding: "32px 0",
        borderBottom: "1px solid #e5e5e5",
        marginBottom: 32,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <img
          src={resolveImage(profile.avatar)}
          alt={profile.username}
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div>
          <h2 style={{ fontSize: 28, fontWeight: 700 }}>
            {profile.username}
          </h2>

          <p style={{ color: "#888", maxWidth: 480 }}>
            {profile.bio}
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <StatPill label="Products" value={profile.deals.length} active />
          <StatPill label="Followers" value={followers} />
          <StatPill label="Following" value={profile.stats.following} />
          <StatPill label="Favorites" value={profile.stats.favorites} />
        </div>

        {!isOwner && (
          <button
            onClick={handleFollow}
            disabled={loadingFollow}
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              border: "none",
              background: isFollowing ? "#e5e7eb" : "#16a34a",
              color: isFollowing ? "#111" : "#fff",
              fontWeight: 600,
              cursor: "pointer",
              opacity: loadingFollow ? 0.7 : 1,
            }}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
