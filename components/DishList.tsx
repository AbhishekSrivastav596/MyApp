import React from 'react';
import { FlatList } from 'react-native';
import DishItem from './DishItem';

type Dish = {
  id: string;
  name: string;
  description: string;
  image: any;
  ingredients: string[];
};

type DishListProps = {
  dishes: Dish[];
  selectedDishes: Record<string, boolean>;
  onToggleSelect: (id: string) => void;
};

export default function DishList({ dishes, selectedDishes, onToggleSelect }: DishListProps) {
  const renderDish = ({ item }: { item: Dish }) => {
    const isSelected = !!selectedDishes[item.id];
    return (
      <DishItem
        id={item.id}
        name={item.name}
        description={item.description}
        image={item.image}
        ingredients={item.ingredients}
        isSelected={isSelected}
        onToggleSelect={onToggleSelect}
      />
    );
  };

  return (
    <FlatList
      data={dishes}
      renderItem={renderDish}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
    />
  );
}
