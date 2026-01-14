import React from "react";
import { Image, ScrollView, Text, View, StyleSheet } from "react-native";

export default function ProfileScreen() {
  // Profile data
  const user = {
    fullName: "Amine Ghita",
    username: "amineghita",
    bio: "Passionate React Native developer and mobile app enthusiast. Love creating beautiful UIs and smooth user experiences.",
    image: "https://via.placeholder.com/200", // replace with real image if available
    location: "Casablanca, Morocco",
    website: "https://amineghita.dev",
    skills: ["React Native", "JavaScript", "UI/UX Design", "Flutter"],
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Image */}
      <Image source={{ uri: user.image }} style={styles.profileImage} />

      {/* Name and Username */}
      <Text style={styles.fullName}>{user.fullName}</Text>
      <Text style={styles.username}>@{user.username}</Text>

      {/* Bio */}
      <Text style={styles.bio}>{user.bio}</Text>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Location</Text>
        <Text style={styles.infoText}>{user.location}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Website</Text>
        <Text style={styles.infoText}>{user.website}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          {user.skills.map((skill, index) => (
            <View key={index} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  fullName: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
  },
  username: {
    fontSize: 16,
    color: "#777",
    marginBottom: 15,
  },
  bio: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  infoSection: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: "#555",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillBadge: {
    backgroundColor: "#ff69b4",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    marginTop: 5,
  },
  skillText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
