"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Plug, Unplug, XCircle } from "lucide-react";

interface FirebaseConnectProps {
  onConnect: (projectId: string) => void;
  onDisconnect: () => void;
  isConnected: boolean;
  initialProjectId: string;
}

export default function FirebaseConnect({
  onConnect,
  onDisconnect,
  isConnected,
  initialProjectId,
}: FirebaseConnectProps) {
  const [projectId, setProjectId] = React.useState(initialProjectId);

  React.useEffect(() => {
    setProjectId(initialProjectId);
  }, [initialProjectId]);

  const handleConnectClick = () => {
    onConnect(projectId);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div className="flex-1 w-full">
        <Input
          type="text"
          placeholder="your-firebase-project-id"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          disabled={isConnected}
          className="max-w-sm"
        />
      </div>
      <div className="flex items-center gap-2">
        {isConnected ? (
          <Button variant="outline" onClick={onDisconnect}>
            <Unplug className="mr-2 h-4 w-4" />
            Disconnect
          </Button>
        ) : (
          <Button onClick={handleConnectClick} disabled={!projectId}>
            <Plug className="mr-2 h-4 w-4" />
            Connect
          </Button>
        )}
        {isConnected ? (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Connected</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground">
            <XCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Disconnected</span>
          </div>
        )}
      </div>
    </div>
  );
}
