// defined a React component that will displaying weather information in a card format
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { WeatherData } from '../types/weather';

type Props = {
  data: WeatherData;
};

const WeatherCard: React.FC<Props> = ({ data }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  
  const capitalizeWords = (str: string) => {
    return str.replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{data.name}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{Math.round(Number(data.main.temp))}°C</Text>
      <Text style={styles.description}>
        {capitalizeWords(data.weather[0].description)}
      </Text>
      
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Feels like</Text>
          <Text style={styles.detailValue}>{Math.round(Number(data.main.feels_like))}°C</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Humidity</Text>
          <Text style={styles.detailValue}>{data.main.humidity}%</Text>
        </View>
      </View>
    </View>
  );
};

export default WeatherCard;

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(190, 219, 247, 0.95)',
    marginTop: 20,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 0,
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  icon: {
    width: 100,
    height: 100,
    marginVertical: 8,
  },
  temp: {
    fontSize: 48,
    fontWeight: '300',
    color: '#333',
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
});