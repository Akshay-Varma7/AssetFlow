import DashboardMetricCard from "../components/DashboardMetricCard";


//React.JSX.Element no need ts infers
export default function Dashboard() {
  const recentActivity: any[] = [];
  return (
    <section>
      <div className="Today-Overview">
        <DashboardMetricCard title="ASSET" metricCards={[]} buttons={[]}/>
        <DashboardMetricCard title="RESOURCE" metricCards={[]} buttons={[]}/>
        <DashboardMetricCard title="others" metricCards={[]} buttons={[]}/>
      </div>
      <div className="Recent-Activity">
        {recentActivity.map((activity) => (
            //see whats this has -diff for asset/resource/mainenance
            <p key={activity.id}>hi</p>
        ))}
      </div>
    </section>
  );
}
//[] accepts as no data to check against
