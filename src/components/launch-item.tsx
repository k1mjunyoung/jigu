"use client";

import { Launch } from "@/types/launch";
import Link from "next/link";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useState } from "react";

export default function LaunchItem({
  id,
  name,
  status,
  net,
  rocket,
  mission,
  launch_service_provider,
  image,
}: Launch) {
  const [imageError, setImageError] = useState(false);

  const formattedDate = new Date(net).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const showImage = image && !imageError;

  // launch-item.tsx 상단에 추가
  const statusVariantMap: Record<
    string,
    "default" | "secondary" | "destructive" | "success" | "warning" | "blue"
  > = {
    "To Be Determined": "secondary",
    "To Be Confirmed": "secondary",
    "Go for Launch": "default",
    "Launch Successful": "success",
    "Launch Failure": "destructive",
  };

  return (
    <Card className="mx-auto w-full mt-8 pt-0">
      <div className="aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
        {showImage ? (
          <img
            src={image.image_url}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover brightness-60 dark:brightness-90"
          />
        ) : (
          <span className="text-muted-foreground text-sm font-medium">
            NO IMAGE
          </span>
        )}
      </div>
      <CardHeader>
        <CardAction>
          <Badge variant={statusVariantMap[status.name] ?? "default"}>
            {status.name}
          </Badge>
        </CardAction>
        <CardTitle>{name.split("|")[0]}</CardTitle>
        {name.split("|")[1]}
        <CardDescription>{launch_service_provider.name}</CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-col gap-2">
        <p>{formattedDate}</p>
        <Button variant="outline" asChild className="w-full">
          <Link href={`/launch/${id}`}>View Event</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
