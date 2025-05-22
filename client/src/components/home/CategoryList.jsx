import { Laptop, Car, Home, Triangle, MoreHorizontal } from 'lucide-react';
import styles from './CategoryList.module.css';

function CategoryCard({ icon, title, adsCount, bgColor }) {
  return (
    <div className={styles.categoryCard} style={{ backgroundColor: bgColor }}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.categoryTitle}>{title}</div>
      <div className={styles.count}>{adsCount.toLocaleString()} ads</div>
    </div>
  );
}

function CategoryList() {
  const categories = [
    {
      icon: <Laptop color="#3b82f6" size={32} />,
      title: 'Computer Equipment',
      adsCount: 1245,
      bgColor: '#e0f2fe',
    },
    {
      icon: <Car color="#10b981" size={32} />,
      title: 'Vehicles',
      adsCount: 3752,
      bgColor: '#d1fae5',
    },
    {
      icon: <Home color="#8b5cf6" size={32} />,
      title: 'Real Estate',
      adsCount: 2187,
      bgColor: '#ede9fe',
    },
    {
      icon: <Triangle color="#f59e0b" size={32} />,
      title: 'Land',
      adsCount: 856,
      bgColor: '#fef9c3',
    },
    {
      icon: <MoreHorizontal color="#f87171" size={32} />,
      title: 'Others',
      adsCount: 5321,
      bgColor: '#fee2e2',
    },
  ];

  return (
    <div className={styles.categoryList}>
      <h2>Browse by Category</h2>
      <div className={styles.cards}>
        {categories.map((cat) => (
          <CategoryCard key={cat.title} {...cat} />
        ))}
      </div>
    </div>
  );
}

export default CategoryList;
