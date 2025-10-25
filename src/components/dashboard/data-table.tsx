"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { SensorData } from "@/lib/types";
import { Clock, Droplets, Thermometer, TrendingUp, Waves } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

interface DataTableProps {
  data: SensorData[];
  isLoading: boolean;
}

const ITEMS_PER_PAGE = 10;

export default function DataTable({ data, isLoading }: DataTableProps) {
  const [currentPage, setCurrentPage] = React.useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, endIndex);

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  
  React.useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sensor Readings</CardTitle>
        <CardDescription>
          A comprehensive log of all sensor data readings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <div className="flex items-center gap-2"><Clock size={16} /> Datetime</div>
                </TableHead>
                <TableHead className="text-right">
                  <div className="flex items-center justify-end gap-2"><Thermometer size={16} /> Temperature</div>
                </TableHead>
                <TableHead className="text-right">
                  <div className="flex items-center justify-end gap-2"><Droplets size={16} /> Humidity</div>
                </TableHead>
                <TableHead className="text-right">
                  <div className="flex items-center justify-end gap-2"><TrendingUp size={16} /> Moisture (%)</div>
                </TableHead>
                <TableHead className="text-right">
                  <div className="flex items-center justify-end gap-2"><Waves size={16} /> Moisture (Raw)</div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                 Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : currentData.length > 0 ? (
                currentData.map((reading) => (
                  <TableRow key={reading.timestamp}>
                    <TableCell className="font-medium">
                      {reading.datetime}
                    </TableCell>
                    <TableCell className="text-right">
                      {reading.temperature.toFixed(2)}°C
                    </TableCell>
                    <TableCell className="text-right">
                      {reading.humidity.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={reading.soil_moisture_percent > 60 ? "default" : "secondary"} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {reading.soil_moisture_percent.toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {reading.soil_moisture_raw}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No data available. Connect to Firebase to see sensor readings.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {data.length > ITEMS_PER_PAGE && (
            <div className="flex items-center justify-end space-x-2 py-4">
            <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={currentPage === 1}
            >
                Previous
            </Button>
            <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
            </span>
            <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={currentPage === totalPages}
            >
                Next
            </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
