import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import styles from './index.module.scss';
import { albumPhotos } from '@/data/mockData';
import { useItemStore } from '@/store/itemStore';

interface PreviewPhoto {
  url: string;
  title: string;
  description: string;
}

const AlbumPage: React.FC = () => {
  const { items } = useItemStore();
  const [previewPhoto, setPreviewPhoto] = useState<PreviewPhoto | null>(null);

  const storyItems = items.filter((item) => item.story && item.story.trim());

  const handlePhotoClick = (photo: typeof albumPhotos[0]) => {
    setPreviewPhoto({
      url: photo.url,
      title: photo.title,
      description: photo.description
    });
  };

  const closePreview = () => {
    setPreviewPhoto(null);
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>故事相册</Text>
        <Text className={styles.headerSubtitle}>珍藏家族记忆，传承美好故事</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>纪念相册</Text>
        <View className={styles.photoGrid}>
          {albumPhotos.map((photo) => (
            <View
              key={photo.id}
              className={styles.photoItem}
              onClick={() => handlePhotoClick(photo)}
            >
              <Image className={styles.photoImage} src={photo.url} mode="aspectFill" />
              <View className={styles.photoOverlay}>
                <Text className={styles.photoTitle}>{photo.title}</Text>
                <Text className={styles.photoDate}>{photo.date}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>物品故事</Text>
        {storyItems.length > 0 ? (
          storyItems.map((item) => (
            <View key={item.id} className={styles.storyCard}>
              <View className={styles.storyHeader}>
                <Image className={styles.storyPhoto} src={item.photoUrl} mode="aspectFill" />
                <View className={styles.storyInfo}>
                  <Text className={styles.storyName}>{item.name}</Text>
                  <Text className={styles.storyCategory}>{item.category}</Text>
                </View>
              </View>
              <View className={styles.storyContent}>
                <Text className={styles.storyLabel}>背后的故事</Text>
                <Text className={styles.storyText}>{item.story}</Text>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.emptyState}>
            <View className={styles.emptyIcon}>
              <Text style={{ fontSize: '48rpx', color: '#9a8b7c' }}>📖</Text>
            </View>
            <Text className={styles.emptyText}>暂无物品故事</Text>
          </View>
        )}
      </View>

      {previewPhoto && (
        <View className={styles.previewModal} onClick={closePreview}>
          <Image className={styles.previewImage} src={previewPhoto.url} mode="aspectFit" />
          <View className={styles.previewInfo}>
            <Text className={styles.previewTitle}>{previewPhoto.title}</Text>
            <Text className={styles.previewDesc}>{previewPhoto.description}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default AlbumPage;
