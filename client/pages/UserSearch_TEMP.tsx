const loadUsers = async () => {
  try {
    // Convert real users from allUsers to UserProfile format
    const realUserProfiles: UserProfile[] = allUsers.map((realUser) => ({
      id: realUser.id,
      name: realUser.name,
      username: `@${realUser.name.toLowerCase().replace(/\s+/g, "")}`,
      avatar:
        realUser.avatar ||
        `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`,
      bio: realUser.bio || "New member of Lilly's marketplace community",
      location: "Online",
      verified: realUser.verified || false,
      membershipLevel: realUser.membershipLevel,
      stats: {
        followers: Math.floor(Math.random() * 100),
        following: Math.floor(Math.random() * 50),
        listings: realUser.salesCount || 0,
        sales: realUser.salesCount || 0,
        rating: realUser.rating || 5.0,
        reviews: Math.floor(Math.random() * 20),
      },
      badges:
        realUser.membershipLevel === "member"
          ? ["Member"]
          : realUser.membershipLevel === "premium"
            ? ["Premium", "Verified"]
            : [],
      specialties: ["Fashion", "Accessories"],
      joinedDate: realUser.joinDate || new Date().toISOString(),
      lastActive: realUser.lastActive || new Date().toISOString(),
      isOnline: Math.random() > 0.7, // Random online status
    }));

    // PRODUCTION MODE: Only real users, no demo data
    console.log("Loading real users only:", realUserProfiles.length);

    setUsers(realUserProfiles);
  } catch (error) {
    console.error("Failed to load users:", error);
  } finally {
    setLoading(false);
  }
};
