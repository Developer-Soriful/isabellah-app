export const updateUserProfile = async (uid: string, updates: Partial<{
    profession: string;
    categories: string[];
    platforms: string[];
    bio: string;
    profileImage: string;
    coverImage: string;
    socials: Record<string, string>;
    experience: string; // 👈 lägg till detta
}>) => {
  // TODO: Implement MongoDB integration for updating user profile
  console.log(`Update user profile for UID: ${uid} with updates:`, updates);
};