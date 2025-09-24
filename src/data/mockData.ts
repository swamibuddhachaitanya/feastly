import { Recipe, Cocktail, User } from '../types';

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Truffle Mushroom Risotto',
    image: 'https://images.pexels.com/photos/4518655/pexels-photo-4518655.jpeg?auto=compress&cs=tinysrgb&w=800',
    difficulty: 'Medium',
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    rating: 4.8,
    reviews: 234,
    ingredients: [
      '2 cups Arborio rice',
      '4 cups warm chicken stock',
      '1/2 cup white wine',
      '8oz mixed mushrooms',
      '2 tbsp truffle oil',
      '1/2 cup parmesan',
      '2 shallots, diced',
      'Fresh thyme'
    ],
    instructions: [
      'Heat stock in a separate pot and keep warm',
      'Sauté shallots until translucent',
      'Add rice, stir for 2 minutes until coated',
      'Add wine and stir until absorbed',
      'Add stock one ladle at a time, stirring constantly',
      'In final 5 minutes, add mushrooms and truffle oil',
      'Finish with parmesan and fresh thyme'
    ],
    cuisine: 'Italian',
    course: 'Main Course',
    pairings: ['Chianti Classico', 'Pinot Noir', 'Prosecco'],
    tags: ['Vegetarian', 'Comfort Food', 'Date Night'],
    author: 'Chef Marco',
    authorAvatar: 'https://images.pexels.com/photos/1499327/pexels-photo-1499327.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Spicy Korean BBQ Tacos',
    image: 'https://images.pexels.com/photos/4958641/pexels-photo-4958641.jpeg?auto=compress&cs=tinysrgb&w=800',
    difficulty: 'Easy',
    prepTime: 20,
    cookTime: 15,
    servings: 6,
    rating: 4.6,
    reviews: 189,
    ingredients: [
      '2 lbs beef short ribs',
      '12 corn tortillas',
      '1 cup kimchi',
      '1/4 cup gochujang',
      '2 tbsp soy sauce',
      '2 tbsp brown sugar',
      '4 green onions',
      'Sesame seeds'
    ],
    instructions: [
      'Marinate beef in gochujang, soy sauce, and brown sugar for 2 hours',
      'Grill beef over high heat for 3-4 minutes per side',
      'Let rest, then slice thinly against the grain',
      'Warm tortillas on grill',
      'Assemble tacos with beef, kimchi, and green onions',
      'Sprinkle with sesame seeds'
    ],
    cuisine: 'Korean-Mexican',
    course: 'Main Course',
    pairings: ['Korean Soju', 'IPA Beer', 'Sake'],
    tags: ['Spicy', 'Fusion', 'Quick & Easy'],
    author: 'Chef Kim',
    authorAvatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-12'
  },
  {
    id: '3',
    title: 'Mediterranean Salmon Bowl',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    difficulty: 'Easy',
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    rating: 4.7,
    reviews: 156,
    ingredients: [
      '2 salmon fillets',
      '1 cup quinoa',
      '1 cucumber, diced',
      '1 cup cherry tomatoes',
      '1/4 red onion',
      '1/2 cup feta cheese',
      '1/4 cup olive oil',
      'Fresh dill and lemon'
    ],
    instructions: [
      'Cook quinoa according to package instructions',
      'Season salmon with salt, pepper, and lemon',
      'Pan-sear salmon for 4-5 minutes per side',
      'Dice cucumber and tomatoes',
      'Combine vegetables with cooked quinoa',
      'Top with salmon, feta, and fresh dill',
      'Drizzle with olive oil and lemon'
    ],
    cuisine: 'Mediterranean',
    course: 'Main Course',
    pairings: ['Sauvignon Blanc', 'Pinot Grigio', 'Rosé'],
    tags: ['Healthy', 'High Protein', 'Gluten Free'],
    author: 'Chef Sofia',
    authorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-10'
  }
];

export const mockCocktails: Cocktail[] = [
  {
    id: '1',
    name: 'Smoked Old Fashioned',
    image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'Whiskey',
    alcoholContent: 35,
    difficulty: 'Medium',
    prepTime: 5,
    rating: 4.9,
    reviews: 342,
    ingredients: [
      { name: 'Bourbon whiskey', amount: '2', unit: 'oz' },
      { name: 'Demerara sugar', amount: '1', unit: 'cube' },
      { name: 'Angostura bitters', amount: '2-3', unit: 'dashes' },
      { name: 'Orange peel', amount: '1', unit: 'piece' },
      { name: 'Wood chips', amount: '1', unit: 'handful' }
    ],
    instructions: [
      'Muddle sugar cube with bitters in rocks glass',
      'Add bourbon and stir with ice',
      'Light wood chips and capture smoke under glass',
      'Remove glass and garnish with orange peel',
      'Serve immediately while smoky aroma remains'
    ],
    garnish: 'Orange peel',
    glassType: 'Rocks glass',
    foodPairings: ['Dark chocolate', 'Grilled steak', 'Aged cheese'],
    tags: ['Classic', 'Strong', 'Smoky'],
    author: 'Mixologist Jake',
    authorAvatar: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-14'
  },
  {
    id: '2',
    name: 'Elderflower Gin Fizz',
    image: 'https://images.pexels.com/photos/1304540/pexels-photo-1304540.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'Gin',
    alcoholContent: 20,
    difficulty: 'Easy',
    prepTime: 3,
    rating: 4.5,
    reviews: 198,
    ingredients: [
      { name: 'Gin', amount: '2', unit: 'oz' },
      { name: 'Elderflower cordial', amount: '1', unit: 'oz' },
      { name: 'Fresh lime juice', amount: '0.5', unit: 'oz' },
      { name: 'Soda water', amount: '3', unit: 'oz' },
      { name: 'Cucumber slice', amount: '2', unit: 'pieces' }
    ],
    instructions: [
      'Add gin, elderflower cordial, and lime juice to shaker',
      'Shake with ice for 10 seconds',
      'Strain into highball glass with fresh ice',
      'Top with soda water',
      'Garnish with cucumber slices'
    ],
    garnish: 'Cucumber slices',
    glassType: 'Highball glass',
    foodPairings: ['Light salads', 'Seafood', 'Fresh fruit'],
    tags: ['Refreshing', 'Light', 'Summer'],
    author: 'Mixologist Emma',
    authorAvatar: 'https://images.pexels.com/photos/1499327/pexels-photo-1499327.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-13'
  }
];

export const mockUser: User = {
  id: '1',
  name: 'Alex Thompson',
  avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
  bio: 'Food enthusiast and home cook passionate about fusion cuisine',
  badges: ['Recipe Master', 'Cocktail Connoisseur', 'Community Star'],
  points: 2450,
  savedRecipes: ['1', '3'],
  savedCocktails: ['1'],
  preferences: {
    cuisines: ['Italian', 'Korean', 'Mediterranean'],
    dietary: ['Vegetarian Options'],
    spiceLevel: 7,
    sweetness: 5,
    alcohol: true
  }
};