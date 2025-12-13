import React, { useEffect, useState } from "react";
import { searchLogs } from "../api/logsApi";
import LogTable from "../components/LogTable";

export default function LogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    searchLogs({ page: 0, size: 20 }).then(res => {
      setLogs(res.content);
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Logs</h2>
      <LogTable logs={logs} />
    </div>
  );
}
