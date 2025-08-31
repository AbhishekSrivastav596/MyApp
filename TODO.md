# UI Implementation Plan for Dish Selection and Ingredient List

## Steps

1. Create Tabs Component
   - Category buttons: Starter, Main Course, Desert, Sides
   - Show count badges on each tab
   - Highlight selected tab with orange background and white text
   - Unselected tabs have border and black text

2. Create Dish List Component
   - Display dishes for selected category
   - Each dish item shows:
     - Dish name in bold
     - Description truncated with "Read more"
     - Ingredient toggle link in orange
     - Dish image on right with rounded corners
     - Add button (green) or Remove button (orange) depending on selection state
   - Show total dish selected count at bottom

3. Create Continue Button
   - Black background with white text
   - Fixed at bottom of screen

4. Create Ingredient List Screen
   - Show dish image at top with rounded corners
   - Dish name and remove button below image
   - Description text below
   - Ingredient list with quantities
   - Scrollable content

5. Styling
   - Match fonts, colors, spacing, and layout exactly as in screenshots
   - Use React Native StyleSheet for styles
   - Use Expo Image component for images

## Notes
- Use React state to manage selected tab, selected dishes, and ingredient toggles
- Create reusable components for Tabs, DishItem, IngredientList
- Ensure UI is responsive and scrollable
