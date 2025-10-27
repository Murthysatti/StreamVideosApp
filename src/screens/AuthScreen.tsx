import React, {useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {authAPI} from '../services/api';
import {storage} from '../utils/storage';

interface AuthScreenProps {
  navigation: any;
}

const AuthScreen: React.FC<AuthScreenProps> = ({navigation}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const response = await authAPI.login({email, password});
        await storage.setToken('dummy_token');
        navigation.replace('Main');
      } else {
        const response = await authAPI.register({email, password, name});
        await storage.setToken('dummy_token');
        navigation.replace('Main');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.msg ||
          (isLogin ? 'Login failed' : 'Registration failed'),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-100"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerClassName="flex-grow justify-center p-5"
        keyboardShouldPersistTaps="handled">
        <View className="bg-white rounded-2xl p-6 shadow-lg">
          <Text className="text-4xl font-bold text-purple-600 text-center mb-2">
            {isLogin ? 'Welcome' : 'Sign Up'}
          </Text>
          <Text className="text-base text-gray-600 text-center mb-8">
            {isLogin ? 'Sign in to continue' : 'Create an account to get started'}
          </Text>

          {/* Name input (only for registration) */}
          {!isLogin && (
            <View className="mb-5">
              <Text className="text-sm font-semibold text-gray-700 mb-2">Name</Text>
              <TextInput
                className="border border-gray-300 rounded-xl p-4 text-base text-gray-800 bg-white"
                placeholder="Enter your name"
                placeholderTextColor="#999"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
          )}

          {/* Email input */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-700 mb-2">Email</Text>
            <TextInput
              className="border border-gray-300 rounded-xl p-4 text-base text-gray-800 bg-white"
              placeholder="Enter your email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>

          {/* Password input */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
            <View className="flex-row items-center border border-gray-300 rounded-xl bg-white">
              <TextInput
                className="flex-1 p-4 text-base text-gray-800"
                placeholder="Enter your password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="p-4">
                <Text className="text-xl">{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Error message */}
          {error ? (
            <Text className="text-red-500 text-sm mb-4 text-center">{error}</Text>
          ) : null}

          {/* Submit button */}
          <TouchableOpacity
            className={`bg-green-600 rounded-xl p-4 items-center mt-2 ${loading ? 'opacity-60' : ''}`}
            onPress={handleAuth}
            disabled={loading}
            activeOpacity={0.8}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-lg font-semibold">
                {isLogin ? 'Login' : 'Sign Up'}
              </Text>
            )}
          </TouchableOpacity>

          {/* Toggle auth mode */}
          <TouchableOpacity
            onPress={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="mt-5 items-center">
            <Text className="text-gray-600 text-sm">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <Text className="text-blue-600 font-semibold">
                {isLogin ? 'Sign Up' : 'Login'}
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;
