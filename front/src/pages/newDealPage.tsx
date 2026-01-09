import DashboardContainer from "../components/layout/DashboardContainer";
import NewDealBuilder from "../components/charts/deals/newDealBuilder";

export default function NewDealPage() {
  return (
    <DashboardContainer>
      <div
        style={{
          minHeight: "100vh",
          padding: "40px 0",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <NewDealBuilder />
        </div>
      </div>
    </DashboardContainer>
  );
}
