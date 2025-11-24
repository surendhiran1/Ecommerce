# TODO: Refactor Cart Page CSS to align with Theme

1. Refactor containerStyles:
   - Use theme spacing for padding
   - Use theme.palette.background.paper for backgroundColor
   - Use theme.shape.borderRadius for borderRadius
   - Use boxShadow consistent with theme shadows or enhanced shadows

2. Refactor emptyCartTypographyStyles:
   - Use theme.palette.text.secondary for color
   - Maintain fontWeight and textAlign

3. Update cartItemContainerStyles:
   - Use theme spacing for margin and padding
   - Use theme.shape.borderRadius for borderRadius
   - Update boxShadow for consistency with theme shadows
   - Maintain hover shadow but aligned with theme shadows

4. Refactor cartItemQuantityContainerStyles and quantityTextFieldStyles:
   - Use theme spacing and flex properties as needed

5. Update imageStyles:
   - Use theme shape borderRadius and boxShadow if applicable

6. Refactor totalBoxStyles:
   - Use theme spacing

7. Refactor proceedButtonStyles:
   - Use theme.palette.primary.main for colors
   - Use theme spacing and borderRadius
   - Align button shadows with theme shadows

8. Refactor quantityInputPropsStyles:
   - Maintain textAlign center

9. Optionally convert style objects to a function that receives theme if required for dynamic styles

10. Test visually on cart page, ensure responsiveness and consistency with rest of app

Implementation file: src/pages/Cart.js

Next steps:
- Implement step by step
- Confirm UI appearance with user after changes
