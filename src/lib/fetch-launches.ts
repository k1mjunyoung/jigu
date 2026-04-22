import { LaunchListResponse } from "@/types/launch";

export default async function fetchLaunches(
  q?: string,
): Promise<LaunchListResponse | null> {
  let url = `https://lldev.thespacedevs.com/2.3.0/launches?limit=10&ordering=-net`;

  if (q) {
    url += `&search=${q}`;
  }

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
