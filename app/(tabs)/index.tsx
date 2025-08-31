import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CategorySelector from '../../components/CategorySelector';
import DishList from '../../components/DishList';

// Placeholder image for missing tandoori-chicken.jpg
const placeholderImage = require('@/assets/images/adaptive-icon.png');

const categories = [
  { id: 'starter', label: 'Starter', count: 0 },
  { id: 'mainCourse', label: 'Main Course', count: 0 },
  { id: 'desert', label: 'Desert', count: 0 },
  { id: 'sides', label: 'Sides', count: 0 },
];

// New dish data from user with remote image URLs (category image used as dish image)
const dishesData: Record<string, { id: string; name: string; description: string; image: { uri: string } | null; ingredients: string[] }[]> = {
  starter: [],
  mainCourse: [
    {
      id: 'kadhaiPaneer1',
      name: 'Kadhai Paneer 1',
      description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
      image: { uri: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png' },
      ingredients: ['Paneer', 'Onion', 'Capsicum', 'Spices'],
    },
    {
      id: 'kadhaiPaneer2',
      name: 'Kadhai Paneer 2',
      description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
      image: { uri: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png' },
      ingredients: ['Paneer', 'Onion', 'Capsicum', 'Spices'],
    },
    {
      id: 'kadhaiPaneer3',
      name: 'Kadhai Paneer 3',
      description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
      image: { uri: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png' },
      ingredients: ['Paneer', 'Onion', 'Capsicum', 'Spices'],
    },
    {
      id: 'kadhaiPaneer4',
      name: 'Kadhai Paneer 4',
      description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
      image: { uri: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png' },
      ingredients: ['Paneer', 'Onion', 'Capsicum', 'Spices'],
    },
  ],
  desert: [],
  sides: [],
};

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('mainCourse');
  const [selectedDishes, setSelectedDishes] = useState<Record<string, boolean>>({});

  const toggleDishSelection = (dishId: string) => {
    setSelectedDishes((prev) => {
      const newSelected = { ...prev };
      if (newSelected[dishId]) {
        delete newSelected[dishId];
      } else {
        newSelected[dishId] = true;
      }
      return newSelected;
    });
  };

  const totalSelected = Object.keys(selectedDishes).length;

  return (
    <View style={styles.container}>
      <CategorySelector
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <Text style={styles.totalSelectedText}>Main Courses Selected ({totalSelected})</Text>
      <DishList
        dishes={dishesData[selectedCategory]}
        selectedDishes={selectedDishes}
        onToggleSelect={toggleDishSelection}
      />
      <TouchableOpacity style={styles.continueButton}>
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  totalSelectedText: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  continueButton: {
    backgroundColor: '#000',
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  continueButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
