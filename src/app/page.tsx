
"use client";

import * as React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download, Leaf, Trash2, Droplets, Thermometer, Waves, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { SensorData } from "@/lib/types";
import { generateMockData, exportToCsv } from "@/lib/data-helpers";
import FirebaseConnect from "@/components/dashboard/firebase-connect";
import SoilMoistureChart from "@/components/dashboard/soil-moisture-chart";
import DataTable from "@/components/dashboard/data-table";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const [projectId, setProjectId] = React.useState("");
  const [isConnected, setIsConnected] = React.useState(false);
  const [sensorData, setSensorData] = React.useState<SensorData[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  const { toast } = useToast();

  React.useEffect(() => {
    const storedId = localStorage.getItem("firebaseProjectId");
    if (storedId) {
      setProjectId(storedId);
      setIsConnected(true);
    } else {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (!isConnected) {
      setSensorData([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    // Simulate initial data load
    const initialData = Array.from({ length: 100 }, () => generateMockData()).sort(
      (a, b) => b.timestamp - a.timestamp
    );
    setSensorData(initialData);
    setIsLoading(false);

    // Simulate real-time data updates
    const interval = setInterval(() => {
      setSensorData((prevData) =>
        [generateMockData(), ...prevData].sort(
          (a, b) => b.timestamp - a.timestamp
        )
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const handleConnect = (id: string) => {
    if (id) {
      setProjectId(id);
      localStorage.setItem("firebaseProjectId", id);
      setIsConnected(true);
      toast({
        title: "Success",
        description: "Connected to Firebase project.",
      });
    }
  };

  const handleDisconnect = () => {
    localStorage.removeItem("firebaseProjectId");
    setProjectId("");
    setIsConnected(false);
    toast({
      title: "Disconnected",
      description: "Disconnected from Firebase project.",
    });
  };

  const handleClearData = () => {
    setSensorData([]);
    toast({
      variant: "destructive",
      title: "Data Cleared",
      description: "All sensor data has been cleared from the dashboard.",
    });
  };

  const chartData = React.useMemo(() => {
    return sensorData.slice(0, 100).reverse();
  }, [sensorData]);

  const latestData = sensorData.length > 0 ? sensorData[0] : null;

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold font-headline">
          <Leaf className="h-6 w-6 text-primary" />
          <span>Soil Porosity Sensor</span>
        </h1>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCsv(sensorData)}
            disabled={sensorData.length === 0}
          >
            <Download className="h-4 w-4 mr-2" />
            Export to CSV
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm" disabled={sensorData.length === 0}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Data
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action will permanently delete all sensor data from the Firebase Realtime Database. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleClearData}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Firebase Configuration</CardTitle>
              <CardDescription>
                Enter your Firebase project ID to connect to the Realtime Database.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FirebaseConnect
                onConnect={handleConnect}
                onDisconnect={handleDisconnect}
                isConnected={isConnected}
                initialProjectId={projectId}
              />
            </CardContent>
          </Card>
        </div>
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
             <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="w-full h-24" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="w-full h-24" />
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="w-full h-24" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="w-full h-24" />
                </CardContent>
              </Card>
          </div>
        ) : isConnected && sensorData.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                    Temperature
                    </CardTitle>
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                    {latestData?.temperature.toFixed(2)}°C
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                    Humidity
                    </CardTitle>
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                    {latestData?.humidity.toFixed(2)}%
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                    Soil Moisture (%)
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                    {latestData?.soil_moisture_percent.toFixed(2)}%
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                    Soil Moisture (Raw)
                    </CardTitle>
                    <Waves className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                    {latestData?.soil_moisture_raw}
                    </div>
                </CardContent>
            </Card>
          </div>
        ) : null}
        {isConnected && (
            <DataTable data={sensorData} isLoading={isLoading} />
        )}
      </main>
    </div>
  );
}
