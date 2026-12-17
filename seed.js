
const { sequelize, Category, Product } = require('./models');

async function seed() {

  await sequelize.sync({ force: true });

 
  const categories = await Category.bulkCreate([
    { name: 'Электроника', description: 'Гаджеты, техника' },
    { name: 'Одежда', description: 'Мужская и женская одежда' },
    { name: 'Книги', description: 'Художественная и учебная литература' }
  ]);


  await Product.bulkCreate([
    { name: 'Смартфон X', price: 29999, categoryId: categories[0].id },
    { name: 'Ноутбук Y', price: 79999, categoryId: categories[0].id },
    { name: 'Футболка Z', price: 1499, categoryId: categories[1].id },
    { name: 'Джинсы W', price: 3999, categoryId: categories[1].id },
    { name: 'Книга «JS для чайников»', price: 1200, categoryId: categories[2].id }
  ]);

  console.log('✅ Seed завершён');
  console.log('   Категорий: 3, товаров: 5');
}

seed()
  .catch((err) => {
    console.error('Ошибка seed:', err);
    process.exit(1);
  })
  .finally(() => sequelize.close());