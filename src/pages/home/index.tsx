import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import styles from './index.module.scss';
import { useItemStore } from '@/store/itemStore';
import { categories } from '@/data/mockData';
import { StatusType, STATUS_MAP } from '@/types';

const HomePage: React.FC = () => {
  const { items } = useItemStore();
  const [selectedStatus, setSelectedStatus] = useState<StatusType | ''>('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const statusOptions: { value: string; label: string }[] = [
    { value: '', label: '全部' },
    { value: 'pending', label: '待处理' },
    { value: 'confirmed', label: '已确认' },
    { value: 'assigned', label: '已分配' },
    { value: 'disputed', label: '有争议' }
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const statusMatch = !selectedStatus || item.status === selectedStatus;
      const categoryMatch = !selectedCategory || item.category === selectedCategory;
      return statusMatch && categoryMatch;
    });
  }, [items, selectedStatus, selectedCategory]);

  const stats = useMemo(() => ({
    total: items.length,
    pending: items.filter((item) => item.status === 'pending').length,
    confirmed: items.filter((item) => item.status === 'confirmed').length,
    assigned: items.filter((item) => item.status === 'assigned').length
  }), [items]);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>旧物传承清单</Text>
        <Text className={styles.subtitle}>记录家族记忆，传承珍贵遗产</Text>
      </View>

      <View className={styles.stats}>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{stats.total}</Text>
          <Text className={styles.statLabel}>总物品</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{stats.pending}</Text>
          <Text className={styles.statLabel}>待处理</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{stats.confirmed}</Text>
          <Text className={styles.statLabel}>已确认</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{stats.assigned}</Text>
          <Text className={styles.statLabel}>已分配</Text>
        </View>
      </View>

      <View className={styles.section}>
        <ScrollView className={styles.filterTabs} scrollX enableFlex>
          {statusOptions.map((option) => (
            <View
              key={option.value}
              className={`${styles.filterTab} ${selectedStatus === option.value ? styles.active : ''}`}
              onClick={() => setSelectedStatus(option.value as StatusType | '')}
            >
              <Text>{option.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View className={styles.section}>
        <ScrollView className={styles.categoryTabs} scrollX enableFlex>
          <View
            className={`${styles.categoryTab} ${!selectedCategory ? styles.active : ''}`}
            onClick={() => setSelectedCategory('')}
          >
            <Text>全部分类</Text>
          </View>
          {categories.map((category) => (
            <View
              key={category.id}
              className={`${styles.categoryTab} ${selectedCategory === category.name ? styles.active : ''}`}
              onClick={() => setSelectedCategory(category.name)}
            >
              <Text>{category.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>物品列表</Text>
        {filteredItems.length > 0 ? (
          <View className={styles.itemList}>
            {filteredItems.map((item) => (
              <View key={item.id} className={styles.itemCard}>
                <View className={styles.itemHeader}>
                  <Image className={styles.itemPhoto} src={item.photoUrl} mode="aspectFill" />
                  <View className={styles.itemInfo}>
                    <Text className={styles.itemName}>{item.name}</Text>
                    <Text className={styles.itemCategory}>{item.category}</Text>
                  </View>
                </View>
                <View className={styles.itemFooter}>
                  <Text className={`${styles.itemStatus} ${item.status}`}>
                    {STATUS_MAP[item.status].label}
                  </Text>
                  <Text className={styles.itemStorage}>存放箱: {item.storageBox}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <View className={styles.emptyIcon}>
              <Text style={{ fontSize: '48rpx', color: '#9a8b7c' }}>📦</Text>
            </View>
            <Text className={styles.emptyText}>暂无匹配的物品</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default HomePage;
