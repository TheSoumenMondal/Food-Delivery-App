import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet } from "react-native";

import { CategoryList } from "@/components/home/CategoryList";
import { HomeHeader } from "@/components/home/HomeHeader";
import { PromoBanner } from "@/components/home/PromoBanner";
import { RecommendedList } from "@/components/home/RecommendedList";
import { SearchBar } from "@/components/home/SearchBar";
import { ScreenContainer } from "@/components/common/ScreenContainer";

export function HomeScreen() {
  return (
    <ScreenContainer edges={["top"]}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />
        <SearchBar />
        <PromoBanner />
        <CategoryList />
        <RecommendedList />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 16,
  },
});
