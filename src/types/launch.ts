export interface LaunchListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Launch[];
}

export interface Launch {
  id: string;
  name: string;
  status: LaunchStatus;
  net: string;
  rocket: Rocket;
  launch_service_provider: Agency;
  mission: Mission | null;
  pad: Pad;
  image: LaunchImage | null;
}

// ?몃? ??낅뱾
export interface LaunchStatus {
  id: number;
  name: string; // "Go for Launch", "TBD" ??  abbrev: string;
  description: string;
}

export interface Agency {
  id: number;
  name: string; // "SpaceX", "NASA" ??  abbrev: string | null;
  type: string;
  country_code: string;
}

export interface Rocket {
  id: number;
  configuration: RocketConfiguration;
}

export interface RocketConfiguration {
  id: number;
  name: string; // "Falcon 9", "Starship" ??  family: string;
  variant: string;
}

export interface Mission {
  id: number;
  name: string;
  description: string;
  type: string;
  orbit: Orbit | null;
}

export interface Orbit {
  id: number;
  name: string; // "Low Earth Orbit" ??  abbrev: string;
}

export interface Pad {
  id: number;
  name: string;
  location: PadLocation;
}

export interface PadLocation {
  id: number;
  name: string; // "Kennedy Space Center, FL, USA" ??  country_code: string;
}

export interface LaunchImage {
  id: number;
  image_url: string;
  thumbnail_url: string;
}
