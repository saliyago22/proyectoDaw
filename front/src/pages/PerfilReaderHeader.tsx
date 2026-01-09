import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardContainer from "../components/layout/DashboardContainer";
import ProfileHeader from "../components/charts/profile/ProfileHeader";
import ProfileDealsGrid from "../components/charts/profile/ProfileDealsGrid";
import { UsersService } from "../services/usersService";

const PerfilReaderHeader = () => {
  const { username } = useParams();

  const [profile, setProfile] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const profileData = await UsersService.getProfile(username!);
        const normalizedDeals = profileData.deals.map((deal: any) => ({
          id: deal.id,
          title: deal.title,
          image: deal.image,
          priceCurrent: deal.price_current,
          priceOld: deal.price_old,
          discountPercent: deal.discount_percent,
        }));

        setProfile({
          ...profileData,
          deals: normalizedDeals,
        });

        try {
          const me = await UsersService.getCurrentUser();
          setCurrentUser(me);
        } catch {
          setCurrentUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [username]);

  if (loading || !profile) {
    return <DashboardContainer>Cargando perfil...</DashboardContainer>;
  }

  const isOwner =
    currentUser && currentUser.username === profile.username;

  return (
    <DashboardContainer>
      <div style={{ width: 1200, margin: "0 auto", marginTop: 20 }}>
        <ProfileHeader profile={profile} isOwner={isOwner} />
        <ProfileDealsGrid deals={profile.deals} isOwner={isOwner} />
      </div>
    </DashboardContainer>
  );
};

export default PerfilReaderHeader;
