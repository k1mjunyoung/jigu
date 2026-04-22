import { LaunchListResponse } from "@/types/launch";

export default async function fetchPreviousLunches(): Promise<LaunchListResponse | null> {
  const url = `https://lldev.thespacedevs.com/2.3.0/launches/previous?limit=5`;

  try {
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
