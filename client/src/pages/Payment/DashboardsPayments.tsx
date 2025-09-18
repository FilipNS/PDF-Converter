// src/pages/Dashboard.tsx
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";

const statCards = [
  { title: "Users", value: "1,245", change: "+12%" },
  { title: "Revenue", value: "$8,430", change: "+18%" },
  { title: "Orders", value: "356", change: "-5%" },
  { title: "Conversion", value: "4.5%", change: "+2%" },
];

const barData = [
  { name: "Jan", revenue: 4000, orders: 240 },
  { name: "Feb", revenue: 3000, orders: 221 },
  { name: "Mar", revenue: 5000, orders: 229 },
  { name: "Apr", revenue: 4780, orders: 200 },
  { name: "May", revenue: 5890, orders: 218 },
  { name: "Jun", revenue: 4390, orders: 250 },
  { name: "Jul", revenue: 6490, orders: 300 },
];

const pieData = [
  { name: "Desktop", value: 400 },
  { name: "Mobile", value: 300 },
  { name: "Tablet", value: 200 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

const tableData = [
  { id: 1, user: "John Doe", order: 120, status: "Completed" },
  { id: 2, user: "Jane Smith", order: 80, status: "Pending" },
  { id: 3, user: "Sam Wilson", order: 150, status: "Completed" },
  { id: 4, user: "Anna Johnson", order: 60, status: "Failed" },
];

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredData = tableData.filter((row) => {
    const matchesSearch = row.user.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      statusFilter === "all" ? true : row.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <Card
            key={card.title}
            className="bg-card/50 backdrop-blur-md border-border/20"
          >
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{card.value}</p>
              <p
                className={`text-sm ${
                  card.change.startsWith("+")
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {card.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Bar Chart */}
        <Card className="bg-card/50 backdrop-blur-md border-border/20">
          <CardHeader>
            <CardTitle>Revenue vs Orders</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="#8884d8" />
                <Bar dataKey="orders" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="bg-card/50 backdrop-blur-md border-border/20">
          <CardHeader>
            <CardTitle>User Devices</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Line Chart */}
        <Card className="bg-card/50 backdrop-blur-md border-border/20">
          <CardHeader>
            <CardTitle>Orders Over Time</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#82ca9d"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Table with Filter & Search */}
      <Card className="bg-card/50 backdrop-blur-md border-border/20">
        <CardHeader>
          <CardTitle>Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <Input
              placeholder="Search by user..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                {statusFilter === "all" ? "All Statuses" : statusFilter}
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <table className="w-full text-sm text-left">
            <thead>
              <tr>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Order</th>
                <th className="py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row) => (
                <tr key={row.id} className="border-t">
                  <td className="py-2 px-4">{row.user}</td>
                  <td className="py-2 px-4">{row.order}</td>
                  <td className="py-2 px-4">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
