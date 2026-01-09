import DashboardContainer from "../components/layout/DashboardContainer";
import EditProfileForm from "../components/charts/profile/EditProfileForm";
export default function EditProfilePage() {
  return (
    <DashboardContainer>
      <div
        style={{
          minHeight: "100vh",
          padding: "40px 0",
        }}
      >
        <div style={{ width: 1200, margin: "0 auto" }}>
          < EditProfileForm/>
        </div>
      </div>
    </DashboardContainer>
  );
}