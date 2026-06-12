import React, { useState } from 'react';
import { View, Text, Image, Input, Textarea, Switch } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useItemStore } from '@/store/itemStore';
import { categories, familyMembers } from '@/data/mockData';

const AddPage: React.FC = () => {
  const { addItem } = useItemStore();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [valueNote, setValueNote] = useState('');
  const [story, setStory] = useState('');
  const [inheritanceTo, setInheritanceTo] = useState('');
  const [repairTasks, setRepairTasks] = useState<string[]>([]);
  const [repairInput, setRepairInput] = useState('');
  const [storageBox, setStorageBox] = useState('');
  const [requiresConfirmation, setRequiresConfirmation] = useState(false);

  const handlePhotoUpload = () => {
    Taro.chooseImage({
      count: 1,
      success: (res) => {
        setPhotoUrl(res.tempFilePaths[0]);
      }
    }).catch(() => {
      setPhotoUrl('https://picsum.photos/id/225/300/300');
    });
  };

  const handleAddRepairTask = () => {
    if (repairInput.trim()) {
      setRepairTasks([...repairTasks, repairInput.trim()]);
      setRepairInput('');
    }
  };

  const handleRemoveRepairTask = (task: string) => {
    setRepairTasks(repairTasks.filter((t) => t !== task));
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Taro.showToast({ title: '请输入物品名称', icon: 'none' });
      return;
    }
    if (!category) {
      Taro.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }

    addItem({
      name: name.trim(),
      category,
      photoUrl: photoUrl || 'https://picsum.photos/id/225/300/300',
      description: description.trim(),
      valueNote: valueNote.trim(),
      story: story.trim(),
      inheritanceTo: inheritanceTo || undefined,
      repairTasks,
      storageBox: storageBox.trim(),
      status: 'pending',
      requiresConfirmation
    });

    Taro.showToast({ title: '录入成功', icon: 'success' });
    
    setName('');
    setCategory('');
    setPhotoUrl('');
    setDescription('');
    setValueNote('');
    setStory('');
    setInheritanceTo('');
    setRepairTasks([]);
    setRepairInput('');
    setStorageBox('');
    setRequiresConfirmation(false);
  };

  return (
    <View className={styles.page}>
      <View className={styles.section}>
        <Text className={styles.sectionTitle}>拍照上传</Text>
        <View className={styles.card}>
          {photoUrl ? (
            <View className={styles.photoPreview}>
              <Image className={styles.photoItem} src={photoUrl} mode="aspectFill" />
            </View>
          ) : (
            <View className={styles.uploadArea} onClick={handlePhotoUpload}>
              <View className={styles.uploadIcon}>
                <Text style={{ fontSize: '48rpx', color: '#9a8b7c' }}>📷</Text>
              </View>
              <Text className={styles.uploadText}>点击拍照或上传图片</Text>
              <Text className={styles.uploadHint}>支持批量拍照</Text>
            </View>
          )}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>基本信息</Text>
        <View className={styles.card}>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>物品名称 *</Text>
            <Input
              className={styles.formInput}
              placeholder="请输入物品名称"
              value={name}
              onChange={(e) => setName(e.detail.value)}
            />
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>物品分类 *</Text>
            <View className={styles.categoryGrid}>
              {categories.map((cat) => (
                <View
                  key={cat.id}
                  className={`${styles.categoryItem} ${category === cat.name ? styles.selected : ''}`}
                  onClick={() => setCategory(cat.name)}
                >
                  <Text>{cat.name}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>物品描述</Text>
            <Textarea
              className={styles.formTextarea}
              placeholder="请描述物品的特征、年代等信息"
              value={description}
              onChange={(e) => setDescription(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>价值与故事</Text>
        <View className={styles.card}>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>价值备注</Text>
            <Textarea
              className={styles.formTextarea}
              placeholder="记录物品的情感价值和市场价值"
              value={valueNote}
              onChange={(e) => setValueNote(e.detail.value)}
            />
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>故事口述</Text>
            <Textarea
              className={styles.formTextarea}
              placeholder="讲述物品背后的故事..."
              value={story}
              onChange={(e) => setStory(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>继承意向</Text>
        <View className={styles.card}>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>指定继承人</Text>
            <View className={styles.memberList}>
              {familyMembers.map((member) => (
                <View
                  key={member.id}
                  className={`${styles.memberItem} ${inheritanceTo === member.name ? styles.selected : ''}`}
                  onClick={() => setInheritanceTo(member.name)}
                >
                  <Image className={styles.memberAvatar} src={member.avatar} mode="aspectFill" />
                  <View className={styles.memberInfo}>
                    <Text className={styles.memberName}>{member.name}</Text>
                    <Text className={styles.memberRelation}>{member.relation}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.switchRow}>
            <Text className={styles.switchLabel}>需要亲属确认</Text>
            <Switch
              checked={requiresConfirmation}
              onChange={(e) => setRequiresConfirmation(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>待修补事项</Text>
        <View className={styles.card}>
          <View className={styles.repairInput}>
            <Input
              className={styles.repairInputField}
              placeholder="添加待修补事项"
              value={repairInput}
              onChange={(e) => setRepairInput(e.detail.value)}
              onConfirm={handleAddRepairTask}
            />
            <View className={styles.repairAddBtn} onClick={handleAddRepairTask}>
              <Text>+</Text>
            </View>
          </View>
          {repairTasks.length > 0 && (
            <View>
              {repairTasks.map((task, index) => (
                <Text key={index} className={styles.repairTag}>
                  {task}
                  <Text className={styles.repairRemove} onClick={() => handleRemoveRepairTask(task)}>
                    ×
                  </Text>
                </Text>
              ))}
            </View>
          )}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>存放位置</Text>
        <View className={styles.card}>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>存放箱编号</Text>
            <Input
              className={styles.formInput}
              placeholder="如：A-001"
              value={storageBox}
              onChange={(e) => setStorageBox(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.footer}>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          <Text>保存物品</Text>
        </View>
      </View>
    </View>
  );
};

export default AddPage;
