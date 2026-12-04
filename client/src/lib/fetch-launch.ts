import { Launch } from "@/types/launch";

export default async function fetchLaunch(id: string): Promise<Launch | null> {
  const url = `https://lldev.thespacedevs.com/2.3.0/launches/${id}/?format=json&mode=detailed`;

  try {
    console.log("fetchLaunch");
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error();
    }

    return (await response.json()) as Launch;
  } catch (error) {
    console.log(error);
    return null;
  }
}
