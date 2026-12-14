import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS, Product } from '@/data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const category = CATEGORIES.find((item) => item.id === id);
  const categoryProducts = PRODUCTS.filter((product) => product.categoryId === id);

  const handleAddProduct = (product: Product) => {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} (₹${product.price}) — Cart feature is coming soon!`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: category?.name ?? 'Category',
        }}
      />

      {!category ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorTitle}>Category not found</Text>
          <Text style={styles.errorSubtitle}>
            No campus category matches ID "{id ?? 'unknown'}".
          </Text>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              <Text style={styles.categorySubtitle}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'item' : 'items'} available
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No products stocked yet</Text>
              <Text style={styles.emptySubtitle}>
                {category.name} currently has 0 items in the catalog. Check back
                soon for new campus arrivals.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <ProductCard product={item} onAdd={handleAddProduct} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#991B1B',
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 15,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  headerContainer: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
    textAlign: 'center',
  },
});