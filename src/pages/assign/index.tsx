import React, { useState, useMemo } from 'react';
import { View, Text, Image, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useItemStore } from '@/store/itemStore';
import { familyMembers } from '@/data/mockData';
import { STATUS_MAP } from '@/types';

type TabType = 'pending' | 'members' | 'disputed';

const AssignPage: React.FC = () => {
  const { items, confirmItem, updateItem } = useItemStore();
  const [activeTab, setActiveTab] = useState<TabType>('pending');
  const [disputeNotes, setDisputeNotes] = useState<Record<string, string>>({});

  const pendingItems = useMemo(() => {
    return items.filter((item) => item.requiresConfirmation && !item.confirmedBy);
  }, [items]);

  const disputedItems = useMemo(() => {
    return items.filter((item) => item.status === 'disputed');
  }, [items]);

  const memberStats = useMemo(() => {
    return familyMembers.map((member) => {
      const assignedItems = items.filter((item) => item.inheritanceTo === member.name);
      const confirmedItems = items.filter((item) =>
        item.confirmedBy?.includes(member.name)
      );
      return {
        ...member,
        assignedCount: assignedItems.length,
        confirmedCount: confirmedItems.length
      };
    });
  }, [items]);

  const handleConfirm = (itemId: string) => {
    Taro.showActionSheet({
      itemList: familyMembers.map((m) => m.name),
      success: (res) => {
        const member = familyMembers[res.tapIndex];
        confirmItem(itemId, member.name);
        Taro.showToast({ title: `${member.name}已确认`, icon: 'success' });
      }
    });
  };

  const handleResolveDispute = (itemId: string) => {
    const note = disputeNotes[itemId] || '';
    if (!note.trim()) {
      Taro.showToast({ title: '请输入处理意见', icon: 'none' });
      return;
    }

    updateItem(itemId, {
      status: 'confirmed',
      disputeNote: note,
      requiresConfirmation: false
    });
    Taro.showToast({ title: '争议已解决', icon: 'success' });
  };

  const renderPendingItems = () => {
    if (pendingItems.length === 0) {
      return (
        <View className={styles.emptyState}>
          <View className={styles.emptyIcon}>
            <Text style={{ fontSize: '48rpx', color: '#9a8b7c' }}>✅</Text>
          </View>
          <Text className={styles.emptyText}>暂无需要确认的物品</Text>
        </View>
      );
    }

    return (
      <View className={styles.section}>
        {pendingItems.map((item) => (
          <View key={item.id} className={styles.itemCard}>
            <View className={styles.itemHeader}>
              <Image className={styles.itemPhoto} src={item.photoUrl} mode="aspectFill" />
              <View className={styles.itemInfo}>
                <Text className={styles.itemName}>{item.name}</Text>
                <Text className={styles.itemCategory}>{item.category}</Text>
              </View>
            </View>
            <View className={styles.inheritanceInfo}>
              <Text className={styles.inheritanceLabel}>拟继承</Text>
              <Text className={styles.inheritanceValue}>{item.inheritanceTo || '未指定'}</Text>
              <View className={styles.confirmStatus}>
                <Text className={`${styles.confirmBadge} pending`}>待确认</Text>
              </View>
            </View>
            <View className={styles.actionButtons}>
              <View
                className={`${styles.actionBtn} primary`}
                onClick={() => handleConfirm(item.id)}
              >
                <Text>确认分配</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderMemberStats = () => {
    return (
      <View className={styles.section}>
        {memberStats.map((member) => (
          <View key={member.id} className={styles.memberCard}>
            <View className={styles.memberHeader}>
              <Image className={styles.memberAvatar} src={member.avatar} mode="aspectFill" />
              <View className={styles.memberInfo}>
                <Text className={styles.memberName}>{member.name}</Text>
                <Text className={styles.memberRelation}>{member.relation}</Text>
              </View>
            </View>
            <View className={styles.memberStats}>
              <View className={styles.memberStat}>
                <Text className={styles.memberStatValue}>{member.assignedCount}</Text>
                <Text className={styles.memberStatLabel}>已分配</Text>
              </View>
              <View className={styles.memberStat}>
                <Text className={styles.memberStatValue}>{member.confirmedCount}</Text>
                <Text className={styles.memberStatLabel}>已确认</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderDisputedItems = () => {
    if (disputedItems.length === 0) {
      return (
        <View className={styles.emptyState}>
          <View className={styles.emptyIcon}>
            <Text style={{ fontSize: '48rpx', color: '#9a8b7c' }}>🤝</Text>
          </View>
          <Text className={styles.emptyText}>暂无争议物品</Text>
        </View>
      );
    }

    return (
      <View className={styles.section}>
        {disputedItems.map((item) => (
          <View key={item.id} className={styles.itemCard}>
            <View className={styles.itemHeader}>
              <Image className={styles.itemPhoto} src={item.photoUrl} mode="aspectFill" />
              <View className={styles.itemInfo}>
                <Text className={styles.itemName}>{item.name}</Text>
                <Text className={styles.itemCategory}>{item.category}</Text>
              </View>
            </View>
            <View className={styles.inheritanceInfo}>
              <Text className={styles.inheritanceLabel}>争议原因</Text>
              <Text className={`${styles.confirmBadge} disputed`}>{item.disputeNote}</Text>
              <View className={styles.disputeSection}>
                <Text className={styles.disputeLabel}>处理意见</Text>
                <Textarea
                  className={styles.disputeTextarea}
                  placeholder="请输入争议处理意见..."
                  value={disputeNotes[item.id] || ''}
                  onChange={(e) =>
                    setDisputeNotes({ ...disputeNotes, [item.id]: e.detail.value })
                  }
                />
              </View>
            </View>
            <View className={styles.actionButtons}>
              <View
                className={`${styles.actionBtn} primary`}
                onClick={() => handleResolveDispute(item.id)}
              >
                <Text>解决争议</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>分配确认</Text>
        <Text className={styles.headerSubtitle}>管理物品继承与亲属确认</Text>
      </View>

      <View className={styles.tabs}>
        <View
          className={`${styles.tab} ${activeTab === 'pending' ? styles.active : ''}`}
          onClick={() => setActiveTab('pending')}
        >
          <Text>待确认 ({pendingItems.length})</Text>
        </View>
        <View
          className={`${styles.tab} ${activeTab === 'members' ? styles.active : ''}`}
          onClick={() => setActiveTab('members')}
        >
          <Text>成员统计</Text>
        </View>
        <View
          className={`${styles.tab} ${activeTab === 'disputed' ? styles.active : ''}`}
          onClick={() => setActiveTab('disputed')}
        >
          <Text>争议处理 ({disputedItems.length})</Text>
        </View>
      </View>

      {activeTab === 'pending' && renderPendingItems()}
      {activeTab === 'members' && renderMemberStats()}
      {activeTab === 'disputed' && renderDisputedItems()}
    </View>
  );
};

export default AssignPage;
