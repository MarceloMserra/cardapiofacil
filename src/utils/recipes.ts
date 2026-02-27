import { Recipe } from '../types';

export const recipes: Recipe[] = [
  // BREAKFAST
  {
    id: 'b1',
    name: 'Ovos Mexidos Simples com Banana',
    type: ['breakfast'],
    ingredients: [
      { name: 'Ovos', amount: 2, unit: 'unidades', category: 'proteins' },
      { name: 'Banana', amount: 1, unit: 'unidade', category: 'fruits' },
      { name: 'Azeite ou Óleo', amount: 1, unit: 'colher de chá', category: 'others' },
      { name: 'Café (com 1 colher de chá de açúcar opcional)', amount: 1, unit: 'xícara', category: 'others' }
    ],
    instructions: [
      'Aqueça a frigideira com um fio de azeite ou óleo.',
      'Bata os ovos ligeiramente com um garfo e tempere com sal a gosto.',
      'Despeje na frigideira e mexa até cozinhar.',
      'Sirva com a banana (pode amassar e colocar canela se quiser) e o café.'
    ],
    prepTime: 10,
    servings: 1,
    metabolicReason: 'Ovos fornecem proteína e gordura boa, segurando a fome e evitando picos de insulina logo cedo.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },
  {
    id: 'b2',
    name: 'Omelete de Repolho',
    type: ['breakfast'],
    ingredients: [
      { name: 'Ovos', amount: 2, unit: 'unidades', category: 'proteins' },
      { name: 'Repolho picado', amount: 1, unit: 'xícara', category: 'vegetables' },
      { name: 'Azeite ou Óleo', amount: 1, unit: 'colher de chá', category: 'others' },
      { name: 'Café (com 1 colher de chá de açúcar opcional)', amount: 1, unit: 'xícara', category: 'others' }
    ],
    instructions: [
      'Pique o repolho bem fininho.',
      'Bata os ovos e misture o repolho, tempere com sal e pimenta.',
      'Despeje na frigideira untada e doure dos dois lados.',
      'Sirva com o café.'
    ],
    prepTime: 10,
    servings: 1,
    metabolicReason: 'O repolho adiciona volume e fibras sem adicionar carboidratos, mantendo a insulina baixa.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },
  {
    id: 'b3',
    name: 'Ovos Cozidos com Maçã',
    type: ['breakfast'],
    ingredients: [
      { name: 'Ovos', amount: 2, unit: 'unidades', category: 'proteins' },
      { name: 'Maçã', amount: 1, unit: 'unidade', category: 'fruits' },
      { name: 'Café (com 1 colher de chá de açúcar opcional)', amount: 1, unit: 'xícara', category: 'others' }
    ],
    instructions: [
      'Cozinhe os ovos em água fervente por 10 minutos.',
      'Descasque e tempere com sal.',
      'Coma acompanhado da maçã e do café.'
    ],
    prepTime: 15,
    servings: 1,
    batchPrep: 'Você pode cozinhar vários ovos de uma vez e guardar na geladeira com casca por até 5 dias.',
    metabolicReason: 'Refeição super prática. A maçã tem fibras que ajudam a absorver o açúcar mais lentamente.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken', 'batch-friendly']
  },

  {
    id: 'b4',
    name: 'Crepioca de Frango Proteica',
    type: ['breakfast', 'lunch', 'dinner'],
    ingredients: [
      { name: 'Ovos', amount: 2, unit: 'unidades', category: 'proteins' },
      { name: 'Massa pronta de Tapioca', amount: 1.5, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Frango desfiado', amount: 100, unit: 'g', category: 'proteins' },
      { name: 'Semente de Chia ou Linhaça (opcional)', amount: 1, unit: 'colher de chá', category: 'others' },
      { name: 'Sal e temperos', amount: 1, unit: 'a gosto', category: 'seasonings' }
    ],
    instructions: [
      'Em uma tigela, bata bem os ovos com um garfo.',
      'Adicione a tapioca, a chia (se tiver) e uma pitada de sal. Misture até ficar homogêneo.',
      'Aqueça uma frigideira antiaderente em fogo baixo e despeje a massa.',
      'Quando soltar do fundo, vire a massa.',
      'Coloque o frango desfiado temperado em uma das metades, dobre a crepioca e deixe dourar mais um pouco.'
    ],
    prepTime: 10,
    servings: 1,
    batchPrep: 'Tenha sempre o frango já cozido e desfiado na geladeira para facilitar o preparo.',
    metabolicReason: 'A grande quantidade de proteína (ovos + frango) e as fibras da chia atrasam a digestão da tapioca, evitando o pico de insulina e garantindo saciedade por horas.',
    tags: ['chicken', 'eggs']
  },
  {
    id: 'b5',
    name: 'Panqueca de Aveia Proteica',
    type: ['breakfast', 'snack'],
    ingredients: [
      { name: 'Ovos', amount: 2, unit: 'unidades', category: 'proteins' },
      { name: 'Farelo ou Farinha de Aveia', amount: 2, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Banana (pequena)', amount: 0.5, unit: 'unidade', category: 'fruits' },
      { name: 'Canela em pó', amount: 1, unit: 'pitada', category: 'seasonings' }
    ],
    instructions: [
      'Amasse a meia banana com um garfo.',
      'Misture os ovos, a aveia, a banana amassada e a canela até formar uma massa homogênea.',
      'Despeje em uma frigideira antiaderente untada com um fio de óleo ou azeite, em fogo baixo.',
      'Quando firmar e fizer furinhos em cima, vire e doure o outro lado.'
    ],
    prepTime: 10,
    servings: 1,
    metabolicReason: 'Os ovos garantem a proteína. A aveia tem fibras que atrasam a digestão, e a canela é um termogênico natural que ajuda a baixar o açúcar no sangue.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },
  {
    id: 'b6',
    name: 'Mingau Proteico de Aveia com Whey',
    type: ['breakfast', 'snack'],
    ingredients: [
      { name: 'Farelo de Aveia', amount: 2, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Whey Protein (sabor de sua preferência)', amount: 1, unit: 'scoop (medidor)', category: 'proteins' },
      { name: 'Água ou Leite vegetal (amêndoas/coco)', amount: 150, unit: 'ml', category: 'others' },
      { name: 'Canela em pó', amount: 1, unit: 'pitada', category: 'seasonings' }
    ],
    instructions: [
      'Em uma panela pequena, misture a aveia e a água (ou leite).',
      'Cozinhe em fogo baixo mexendo sempre até engrossar (cerca de 3 minutos).',
      'Desligue o fogo. ISSO É MUITO IMPORTANTE: adicione o Whey apenas com o fogo desligado para não empelotar nem perder nutrientes.',
      'Misture bem o Whey, polvilhe canela e sirva.'
    ],
    prepTime: 5,
    servings: 1,
    metabolicReason: 'Um mingau normal daria um pico de insulina enorme. Ao adicionar o Whey Protein, você transforma o prato em uma refeição de baixo índice glicêmico e altíssima saciedade.',
    tags: ['no-meat', 'no-fish', 'no-chicken', 'eggs']
  },
  {
    id: 's4',
    name: 'Vitamina Rápida de Whey com Morango e Chia',
    type: ['snack', 'breakfast'],
    ingredients: [
      { name: 'Whey Protein', amount: 1, unit: 'scoop (medidor)', category: 'proteins' },
      { name: 'Morangos (frescos ou congelados)', amount: 5, unit: 'unidades', category: 'fruits' },
      { name: 'Semente de Chia', amount: 1, unit: 'colher de sopa', category: 'others' },
      { name: 'Água gelada', amount: 200, unit: 'ml', category: 'others' }
    ],
    instructions: [
      'Coloque todos os ingredientes no liquidificador.',
      'Bata bem até ficar cremoso.',
      'Beba logo em seguida para aproveitar a textura da chia.'
    ],
    prepTime: 5,
    servings: 1,
    metabolicReason: 'O morango é uma das frutas com menos açúcar (frutose) que existe. O Whey fornece proteína pura para os músculos e a chia forma um gel no estômago que tira a fome por horas.',
    tags: ['no-meat', 'no-fish', 'no-chicken', 'eggs']
  },
  // LUNCH
  {
    id: 'l1',
    name: 'Prato Feito: Frango, Arroz, Feijão e Salada',
    type: ['lunch'],
    ingredients: [
      { name: 'Sobrecoxa ou Peito de Frango', amount: 150, unit: 'g', category: 'proteins' },
      { name: 'Arroz cozido', amount: 3, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Feijão cozido', amount: 1, unit: 'concha', category: 'carbs' },
      { name: 'Alface e Tomate', amount: 1, unit: 'porção', category: 'vegetables' },
      { name: 'Cebola e Alho', amount: 1, unit: 'porção', category: 'seasonings' },
      { name: 'Azeite ou Óleo', amount: 1, unit: 'colher de chá', category: 'others' }
    ],
    instructions: [
      'Tempere o frango com alho, sal e pimenta.',
      'Grelhe o frango na frigideira com um fio de óleo ou asse na airfryer por 20 min.',
      'Aqueça o arroz e o feijão.',
      'Monte o prato com a salada temperada com limão e um fio de azeite.'
    ],
    prepTime: 25,
    servings: 1,
    batchPrep: 'Cozinhe o feijão e o arroz para a semana toda. O frango pode ser grelhado em maior quantidade.',
    metabolicReason: 'A combinação de arroz e feijão é excelente, mas a porção controlada evita pico de insulina. O frango garante a saciedade.',
    tags: ['chicken', 'batch-friendly']
  },
  {
    id: 'l2',
    name: 'Carne Moída Refogada com Chuchu e Arroz',
    type: ['lunch'],
    ingredients: [
      { name: 'Carne Moída', amount: 150, unit: 'g', category: 'proteins' },
      { name: 'Chuchu picado', amount: 1, unit: 'xícara', category: 'vegetables' },
      { name: 'Arroz cozido', amount: 3, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Feijão cozido', amount: 1, unit: 'concha', category: 'carbs' },
      { name: 'Cebola e Alho', amount: 1, unit: 'porção', category: 'seasonings' }
    ],
    instructions: [
      'Refogue a cebola e o alho, adicione a carne moída e deixe dourar.',
      'Adicione o chuchu picado, um pouco de água, tampe e deixe cozinhar até o chuchu amolecer.',
      'Sirva com o arroz e feijão.'
    ],
    prepTime: 20,
    servings: 1,
    batchPrep: 'A carne moída com chuchu congela muito bem. Faça a mais para marmitas.',
    metabolicReason: 'O chuchu aumenta o volume da refeição com quase zero calorias, ajudando a encher o estômago.',
    tags: ['meat', 'batch-friendly']
  },
  {
    id: 'l3',
    name: 'Omelete de Forno com Legumes e Arroz',
    type: ['lunch'],
    ingredients: [
      { name: 'Ovos', amount: 3, unit: 'unidades', category: 'proteins' },
      { name: 'Abobrinha ralada', amount: 0.5, unit: 'unidade', category: 'vegetables' },
      { name: 'Cenoura ralada', amount: 0.5, unit: 'unidade', category: 'vegetables' },
      { name: 'Arroz cozido', amount: 3, unit: 'colheres de sopa', category: 'carbs' },
      { name: 'Feijão cozido', amount: 1, unit: 'concha', category: 'carbs' }
    ],
    instructions: [
      'Bata os ovos e misture a abobrinha e cenoura raladas. Tempere bem.',
      'Despeje em um refratário untado e asse (forno ou airfryer) por 15-20 minutos.',
      'Sirva com o arroz e feijão.'
    ],
    prepTime: 25,
    servings: 1,
    metabolicReason: 'Refeição super barata e rica em nutrientes. Os ovos substituem a carne perfeitamente.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },

  // DINNER (Low Carb)
  {
    id: 'd1',
    name: 'Salada Completa de Frango Desfiado',
    type: ['dinner'],
    ingredients: [
      { name: 'Frango desfiado', amount: 150, unit: 'g', category: 'proteins' },
      { name: 'Alface, Tomate, Cenoura ralada', amount: 1, unit: 'prato fundo', category: 'vegetables' },
      { name: 'Azeite', amount: 1, unit: 'colher de sopa', category: 'others' },
      { name: 'Limão e sal', amount: 1, unit: 'porção', category: 'seasonings' }
    ],
    instructions: [
      'Misture todos os vegetais em um prato grande.',
      'Adicione o frango desfiado por cima.',
      'Tempere com azeite, limão e sal.'
    ],
    prepTime: 10,
    servings: 1,
    batchPrep: 'Cozinhe e desfie o peito de frango no final de semana. Guarde em potes na geladeira.',
    metabolicReason: 'Jantar sem carboidratos densos. Ajuda a baixar a insulina durante a noite, facilitando a queima de gordura.',
    tags: ['chicken', 'batch-friendly']
  },
  {
    id: 'd2',
    name: 'Omelete Rápido de Tomate e Cebola',
    type: ['dinner'],
    ingredients: [
      { name: 'Ovos', amount: 3, unit: 'unidades', category: 'proteins' },
      { name: 'Tomate picado', amount: 1, unit: 'unidade', category: 'vegetables' },
      { name: 'Cebola picada', amount: 0.5, unit: 'unidade', category: 'seasonings' },
      { name: 'Azeite ou Óleo', amount: 1, unit: 'colher de chá', category: 'others' }
    ],
    instructions: [
      'Bata os ovos e misture o tomate e a cebola.',
      'Despeje na frigideira untada e doure dos dois lados.',
      'Sirva com uma salada verde se desejar.'
    ],
    prepTime: 10,
    servings: 1,
    metabolicReason: 'Proteína pura e rápida. Sem carboidratos para garantir um sono com insulina baixa.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },
  {
    id: 'd3',
    name: 'Carne Moída com Repolho Refogado',
    type: ['dinner'],
    ingredients: [
      { name: 'Carne Moída', amount: 150, unit: 'g', category: 'proteins' },
      { name: 'Repolho fatiado', amount: 2, unit: 'xícaras', category: 'vegetables' },
      { name: 'Cebola e Alho', amount: 1, unit: 'porção', category: 'seasonings' }
    ],
    instructions: [
      'Refogue a carne moída com cebola e alho até dourar.',
      'Adicione o repolho fatiado, tampe a panela e deixe murchar por 5 minutos.',
      'Tempere com sal e pimenta.'
    ],
    prepTime: 15,
    servings: 1,
    metabolicReason: 'O repolho é muito barato e rende muito. Refogado com a carne, fica saboroso e sacia muito sem subir a glicose.',
    tags: ['meat']
  },

  // SNACKS
  {
    id: 's1',
    name: 'Ovo Cozido',
    type: ['snack'],
    ingredients: [
      { name: 'Ovo', amount: 1, unit: 'unidade', category: 'proteins' }
    ],
    instructions: [
      'Cozinhe o ovo por 10 minutos.',
      'Descasque e coma com uma pitada de sal.'
    ],
    prepTime: 10,
    servings: 1,
    metabolicReason: 'O melhor lanche possível: pura proteína e gordura boa. Zero pico de insulina.',
    tags: ['eggs', 'no-meat', 'no-fish', 'no-chicken']
  },
  {
    id: 's2',
    name: 'Porção de Amendoim Torrado',
    type: ['snack'],
    ingredients: [
      { name: 'Amendoim torrado sem açúcar', amount: 30, unit: 'g (1 mão fechada)', category: 'proteins' }
    ],
    instructions: [
      'Coma a porção de amendoim. Cuidado para não exagerar na quantidade.'
    ],
    prepTime: 0,
    servings: 1,
    metabolicReason: 'Gorduras boas que dão muita saciedade. Mas atenção à quantidade para não estourar as calorias.',
    tags: ['no-meat', 'no-fish', 'no-chicken', 'eggs']
  },
  {
    id: 's3',
    name: 'Maçã',
    type: ['snack'],
    ingredients: [
      { name: 'Maçã', amount: 1, unit: 'unidade', category: 'fruits' }
    ],
    instructions: [
      'Lave e coma com casca.'
    ],
    prepTime: 0,
    servings: 1,
    metabolicReason: 'Se a vontade de doce bater, a maçã com casca é a melhor opção barata e com fibras.',
    tags: ['no-meat', 'no-fish', 'no-chicken', 'eggs']
  }
];
