import { useState } from "react";
import ConnectionPage from "@/components/ConnectionPage";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);

  if (!isConnected) {
    return <ConnectionPage />;
  }

  return <Dashboard />;
}
