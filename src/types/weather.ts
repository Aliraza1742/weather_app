export interface WeatherData {
  message: string;
  cod: number;
  name: string;
  main: {
    feels_like(feels_like: any): import("react").ReactNode;
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}
