import React from 'react'
import OrderDashboardDetails from '../components/OrderDashboardDetails'
import BestSellersDashboard from '../components/BestSellersDashboard';

export default function Dashboard() {
  return <div className="mn_admin_body_wrp">
      <OrderDashboardDetails />
      <BestSellersDashboard/>
    </div>;
}
