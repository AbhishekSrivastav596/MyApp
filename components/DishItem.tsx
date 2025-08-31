import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Modal, ScrollView } from 'react-native';

type DishItemProps = {
  id: string;
  name: string;
  description: string;
  image: any;
  ingredients: string[];
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
};

export default function DishItem({ id, name, description, image, ingredients, isSelected, onToggleSelect }: DishItemProps) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <View style={styles.dishItem}>
        <View style={styles.dishInfo}>
          <Text style={styles.dishName}>{name}</Text>
          <Text style={styles.dishDescription}>
            {description} <Text style={styles.readMore}>Read more</Text>
          </Text>
          <TouchableOpacity>
            <Text style={styles.ingredientText}>🍲 Ingredient</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.dishImageContainer}>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Image source={image} style={styles.dishImage} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.addButton, isSelected ? styles.removeButton : null]}
            onPress={() => onToggleSelect(id)}
          >
            <Text style={[styles.addButtonText, isSelected ? styles.removeButtonText : null]}>
              {isSelected ? 'Remove' : 'Add +'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Image source={image} style={styles.modalImage} />
              <Text style={styles.modalTitle}>{name}</Text>
              <Text style={styles.modalDescription}>{description}</Text>
              <Text style={styles.modalSubtitle}>Ingredients</Text>
              {ingredients.map((ingredient, index) => (
                <Text key={index} style={styles.modalIngredient}>
                  {ingredient}
                </Text>
              ))}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  dishItem: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    elevation: 2,
  },
  dishInfo: {
    flex: 1,
  },
  dishName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  dishDescription: {
    color: '#666',
  },
  readMore: {
    color: '#0000FF',
  },
  ingredientText: {
    color: '#FF7F00',
    marginTop: 4,
  },
  dishImageContainer: {
    alignItems: 'center',
    marginLeft: 8,
  },
  dishImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  addButton: {
    marginTop: 4,
    backgroundColor: '#00FF00',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  removeButton: {
    backgroundColor: '#FF7F00',
  },
  addButtonText: {
    color: '#fff',
  },
  removeButtonText: {
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    maxHeight: '80%',
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 8,
  },
  modalDescription: {
    marginBottom: 12,
  },
  modalSubtitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  modalIngredient: {
    marginBottom: 2,
  },
  closeButton: {
    marginTop: 12,
    backgroundColor: '#FF7F00',
    paddingVertical: 8,
    borderRadius: 4,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
