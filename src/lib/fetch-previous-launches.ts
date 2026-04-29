import { LaunchListResponse } from "@/types/launch";

export default async function fetchPreviousLaunches(): Promise<LaunchListResponse | null> {
  const now = new Date().toISOString();
  const url = `https://lldev.thespacedevs.com/2.3.0/launches/previous?limit=5&ordering=-net&net__lte=${now}`;

  try {
    console.log("fetchPreviousLaunches");
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error();
    }

    const data = (await response.json()) as LaunchListResponse;
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}
