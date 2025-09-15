const dummyUserData = {
  greeting: "Good Morning", // This can change based on time of day
  surname: "Johnson",
  firstname: "Alex",
  position: "Warehouse Manager", // e.g., Inventory Clerk, Stock Manager, Supply Lead
  profilePicture: require("../assets/profile.png"), // or require('../assets/user.png')

  // Key Inventory Metrics for the dashboard
  inventoryStats: {
    totalItems: 1245,
    lowStockItems: 47, // Items below the minimum threshold
    outOfStockItems: 12,
    totalCategories: 18,
    value: 124530.75, // Total value of all inventory
  },

  // Recent inventory activities (restocks, adjustments, etc.)
  recentActivity: [
    {
      id: 1,
      action: "Restocked",
      itemName: "Phillips Head Screws (50pk)",
      quantity: 500,
      timestamp: "2023-10-26T09:30:00Z",
    },
    {
      id: 2,
      action: "Adjusted",
      itemName: "Graphic Cards - RTX 4080",
      quantity: -2,
      reason: "Damaged",
      timestamp: "2023-10-25T15:22:00Z",
    },
    {
      id: 3,
      action: "Checked Out",
      itemName: "Laptop Dell XPS 15",
      quantity: 1,
      by: "Sarah Connor",
      timestamp: "2023-10-25T11:05:00Z",
    },
  ],

  // Quick overview of items that need attention
  alerts: [
    {
      id: 1,
      type: "low-stock",
      itemName: "USB-C Cables",
      currentLevel: 5,
      minLevel: 10,
    },
    { id: 2, type: "out-of-stock", itemName: "Printer Paper (A4)" },
  ],
};

export default dummyUserData;
