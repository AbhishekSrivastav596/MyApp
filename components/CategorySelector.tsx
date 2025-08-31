import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

type Category = {
  id: string;
  label: string;
  count: number;
};

type CategorySelectorProps = {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
};

export default function CategorySelector({ categories, selectedCategory, onSelectCategory }: CategorySelectorProps) {
  const renderCategory = ({ item }: { item: Category }) => {
    const isSelected = item.id === selectedCategory;
    return (
      <TouchableOpacity
        style={[styles.categoryButton, isSelected ? styles.categoryButtonSelected : null]}
        onPress={() => onSelectCategory(item.id)}
      >
        <Text style={[styles.categoryText, isSelected ? styles.categoryTextSelected : null]}>
          {item.label} {item.count > 0 ? item.count : ''}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.categoriesContainer}>
      <FlatList
        data={categories}
        horizontal
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  categoriesContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  categoryButtonSelected: {
    backgroundColor: '#FF7F00',
    borderColor: '#FF7F00',
  },
  categoryText: {
    color: '#000',
  },
  categoryTextSelected: {
    color: '#fff',
  },
});
