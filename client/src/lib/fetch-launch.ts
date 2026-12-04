import { Launch } from "@/types/launch";
import { LL2_API_URL } from "@/lib/ll2";

export default async function fetchLaunch(id: string): Promise<Launch | null> {
  const url = `${LL2_API_URL}/launches/${id}/?format=json&mode=detailed`;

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
