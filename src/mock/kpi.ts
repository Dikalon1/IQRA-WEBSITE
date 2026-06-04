export const kpi = {
  reviews: {
    total: 24,
    growth: "+33%",
    daily: [
      { day: 1, count: 0 }, { day: 5, count: 2 }, { day: 10, count: 1 }, { day: 15, count: 3 }, { day: 20, count: 2 }, { day: 25, count: 1 }, { day: 31, count: 0 }
    ]
  },
  renewals: {
    amount: 342000,
    bonus: 17100,
    threshold: 300000,
    history: [
      { date: "01.05", amount: 50000 }, { date: "08.05", amount: 120000 }, { date: "15.05", amount: 210000 }, { date: "22.05", amount: 280000 }, { date: "31.05", amount: 342000 }
    ]
  },
  structure: [
    { name: "Видеоотзывы", value: 35, count: 24, color: "#6B4EFF" },
    { name: "Продления", value: 65, amount: 342000, color: "#22C55E" }
  ]
};
