import React from "react";

export default function Admin() {
  return (
    <section className="admin">
      <h2>Admin Dashboard</h2>
      <div className="admin-cards">
        <div className="admin-card">Manage Products</div>
        <div className="admin-card">View Orders</div>
        <div className="admin-card">Add Discounts</div>
      </div>
    </section>
  );
}
