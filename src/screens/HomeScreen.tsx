// Fetch api data + Show Weather
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import WeatherCard from '../components/WeatherCard';
import { WeatherData } from '../types/weather';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');
const API_KEY = '168d9a4d63209227ddaa7cb8447dab3d';

// Responsive scaling functions
const scaleFont = (size: number) => size * (width / 375);
const verticalScale = (size: number) => size * (height / 667);
const moderateScale = (size: number, factor = 0.5) => size + (scaleFont(size) - size) * factor;

const HomeScreen = () => {
  const [city, setCity] = useState<string>('Lahore');
  const [query, setQuery] = useState<string>('Lahore');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data: WeatherData = await res.json();

      if (data.cod !== 200) {
        throw new Error(data.message || 'City not found');
      }

      setWeather(data);
    } catch (err: any) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(query);
  }, [query]);

  const handleSearch = () => {
    if (city.trim()) {
      setQuery(city.trim());
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      
      <LinearGradient
        colors={['#4A90E2', '#357ABD', '#233e87ff']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.heading}>🌤️ Weather Forecast</Text>
          <Text style={styles.subtitle}>Discover weather around the world</Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <View style={styles.inputContainer}>
              <Icon name="search" style={styles.inputIcon} color="#000" />
              <TextInput
                placeholder="Enter city name..."
                placeholderTextColor="#B0BEC5"
                value={city}
                onChangeText={setCity}
                style={styles.input}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
            </View>
            <TouchableOpacity 
              style={styles.searchButton}
              onPress={handleSearch}
              activeOpacity={0.8}
            >
              <Text style={styles.searchButtonText}>Search</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FFFFFF" />
              <Text style={styles.loadingText}>Fetching weather data...</Text>
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
              <Text style={styles.errorMessage}>{error}</Text>
              <TouchableOpacity 
                style={styles.retryButton}
                onPress={() => fetchWeather(query)}
                activeOpacity={0.8}
              >
                <Text style={styles.retryButtonText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          ) : weather ? (
            <View style={styles.weatherContainer}>
              <WeatherCard data={weather} />
            </View>
          ) : null}
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: moderateScale(20),
  },
  header: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? verticalScale(60) : verticalScale(40),
    paddingBottom: verticalScale(20),
  },
  heading: {
    fontSize: moderateScale(28),
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: verticalScale(8),
    marginTop: verticalScale(15),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: moderateScale(16),
    color: '#e9f3faff',
    textAlign: 'center',
    opacity: 0.9,
  },
  searchContainer: {
    marginBottom: verticalScale(30),
    paddingHorizontal: moderateScale(4),
    marginTop: verticalScale(18),
    paddingVertical: verticalScale(10),
  },
  searchWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: moderateScale(25),
    padding: moderateScale(4),
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(8) },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(16),
    elevation: 8,
    width: width * 0.9,
    alignSelf: 'center',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(2),
  },
  inputIcon: {
    fontSize: moderateScale(24),
    marginRight: moderateScale(12),
    color: '#666',
  },
  input: {
    flex: 1,
    fontSize: moderateScale(16),
    color: '#333',
    paddingVertical: verticalScale(16),
    fontWeight: '500',
  },
  searchButton: {
    backgroundColor: '#4A90E2',
    borderRadius: moderateScale(21),
    paddingVertical: verticalScale(16),
    paddingHorizontal: moderateScale(28),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2e5480ff',
    shadowOffset: { width: 0, height: moderateScale(4) },
    shadowOpacity: 0.3,
    shadowRadius: moderateScale(8),
    elevation: 6,
    minWidth: moderateScale(90),
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(40),
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    marginTop: verticalScale(16),
    opacity: 0.9,
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: moderateScale(16),
    padding: moderateScale(30),
    margin: moderateScale(20),
  },
  errorIcon: {
    fontSize: moderateScale(48),
    marginBottom: verticalScale(16),
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(20),
    fontWeight: '600',
    marginBottom: verticalScale(8),
    textAlign: 'center',
  },
  errorMessage: {
    color: '#E3F2FD',
    fontSize: moderateScale(16),
    textAlign: 'center',
    marginBottom: verticalScale(20),
    opacity: 0.9,
  },
  retryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(24),
    paddingVertical: verticalScale(12),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
  weatherContainer: {
    flex: 1,
    width: width * 0.95,
    alignSelf: 'center',
  },
});

export default HomeScreen;