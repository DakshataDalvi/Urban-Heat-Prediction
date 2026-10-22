/**
 * weatherService.ts
 * Integrates the Open-Meteo API for live meteorological observations (Mumbai & Pune).
 * Cites Open-Meteo as the source.
 * 
 * SCIENTIFIC DISTINCTION:
 * Live Weather observations measure 2-meter ambient air temperature from meteorological
 * sensors and reanalysis models. This is distinctly different from satellite-derived
 * Land Surface Temperature (LST), which measures the radiometric skin temperature of the ground.
 */

export interface LiveWeatherData {
  city: 'Mumbai' | 'Pune';
  temperature: number;      // Air temperature in °C (2m above ground)
  humidity: number;         // Relative humidity (%)
  windSpeed: number;        // Wind speed (km/h at 10m)
  condition: string;        // Textual description (e.g. Clear Sky, Partly Cloudy)
  weatherCode: number;      // WMO standard weather code
  timestamp: string;        // Data observation timestamp from Open-Meteo
  fetchedAt: string;        // Client fetch timestamp
  source: string;           // "Open-Meteo API (Live Weather)"
  elevation?: number;
}

export const CITY_COORDINATES = {
  Mumbai: { lat: 19.0760, lng: 72.8777, name: 'Mumbai' },
  Pune:   { lat: 18.5204, lng: 73.8567, name: 'Pune' },
} as const;

/**
 * Maps standard WMO Weather interpretation codes to human-readable text and icon identifier
 */
export function getWeatherInterpretation(code: number): { description: string; iconKey: string } {
  switch (code) {
    case 0:
      return { description: 'Clear Sky', iconKey: 'sun' };
    case 1:
      return { description: 'Mainly Clear', iconKey: 'sun-dim' };
    case 2:
      return { description: 'Partly Cloudy', iconKey: 'cloud-sun' };
    case 3:
      return { description: 'Overcast', iconKey: 'cloud' };
    case 45:
    case 48:
      return { description: 'Fog / Mist', iconKey: 'cloud-fog' };
    case 51:
    case 53:
    case 55:
      return { description: 'Drizzle', iconKey: 'cloud-drizzle' };
    case 61:
    case 63:
    case 65:
      return { description: 'Rain', iconKey: 'cloud-rain' };
    case 71:
    case 73:
    case 75:
      return { description: 'Light Snowfall', iconKey: 'cloud-snow' };
    case 80:
    case 81:
    case 82:
      return { description: 'Rain Showers', iconKey: 'cloud-rain' };
    case 95:
    case 96:
    case 99:
      return { description: 'Thunderstorm', iconKey: 'cloud-lightning' };
    default:
      return { description: 'Partly Cloudy', iconKey: 'cloud-sun' };
  }
}

/**
 * Fetches current live weather observations for Mumbai or Pune from Open-Meteo.
 * Includes timeout and automatic retry on overload.
 */
export async function fetchLiveWeather(
  city: 'Mumbai' | 'Pune',
  retries = 1
): Promise<LiveWeatherData> {
  const coords = CITY_COORDINATES[city];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Open-Meteo HTTP ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();

    if (data.error) {
      throw new Error(data.reason || 'Open-Meteo temporary service limitation');
    }

    const current = data.current;
    if (!current) {
      throw new Error('Incomplete weather response received');
    }

    const interpretation = getWeatherInterpretation(current.weather_code ?? 0);

    return {
      city,
      temperature: Math.round((current.temperature_2m ?? 0) * 10) / 10,
      humidity: Math.round(current.relative_humidity_2m ?? 0),
      windSpeed: Math.round((current.wind_speed_10m ?? 0) * 10) / 10,
      condition: interpretation.description,
      weatherCode: current.weather_code ?? 0,
      timestamp: current.time || new Date().toISOString(),
      fetchedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      source: 'Open-Meteo API',
      elevation: data.elevation,
    };
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (retries > 0) {
      // Short delay before retry in case of transient rate limit or overload
      await new Promise(r => setTimeout(r, 1200));
      return fetchLiveWeather(city, retries - 1);
    }
    throw new Error(err.message || 'Unable to connect to live weather feed');
  }
}
