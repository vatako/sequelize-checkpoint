
const { sequelize, Category, Product } = require('./models');

async function main() {

  console.log('\n📋 Запрос 1: findAll() — все категории');
  const allCategories = await Category.findAll();
  allCategories.forEach((c) => {
    console.log(`   #${c.id}  ${c.name} — ${c.description}`);
  });

  console.log('\n📋 Запрос 2: findByPk(1) — категория с id = 1');
  const cat1 = await Category.findByPk(1);
  if (cat1) {
    console.log(`   Найдено: #${cat1.id} ${cat1.name}`);
  } else {
    console.log('   Не найдено');
  }


  console.log('\n📋 Запрос 3: findAll({ where: { name: "Электроника" } })');
  const filtered = await Category.findAll({ where: { name: 'Электроника' } });
  console.log(`   Найдено категорий: ${filtered.length}`);
  filtered.forEach((c) => console.log(`   - ${c.name}: ${c.description}`));

  console.log('\n📋 Запрос 4: findAll({ include: Product }) — категории с товарами');
  const withProducts = await Category.findAll({
    include: [{ model: Product, as: 'products' }]
  });
  withProducts.forEach((c) => {
    console.log(`   ${c.name}:`);
    c.products.forEach((p) => {
      console.log(`     - #${p.id} ${p.name} — ${p.price} ₽`);
    });
  });


  console.log('\n📋 Запрос 5: create() — новый товар');
  const newProduct = await Product.create({
    name: 'Наушники A',
    price: 4999,
    categoryId: 1
  });
  console.log(`   Создан: #${newProduct.id} ${newProduct.name} — ${newProduct.price} ₽`);

  console.log('\n📋 Проверка после create(): товары категории #1');
  const cat1WithProducts = await Category.findByPk(1, {
    include: [{ model: Product, as: 'products' }]
  });
  cat1WithProducts.products.forEach((p) => console.log(`   - ${p.name}`));
}

main()
  .catch((err) => {
    console.error('Ошибка запросов:', err);
    process.exit(1);
  })
  .finally(() => sequelize.close());