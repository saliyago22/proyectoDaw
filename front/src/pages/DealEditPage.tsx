import DashboardContainer from "../components/layout/DashboardContainer";
import EditDealBuilder from "../components/charts/deals/editDealBuilder";

export default function DealEditPage() {
  return (
    <DashboardContainer>
      <div
        style={{
          minHeight: "100vh",
          padding: "40px 0",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <EditDealBuilder />
        </div>
      </div>
    </DashboardContainer>
  );
}
