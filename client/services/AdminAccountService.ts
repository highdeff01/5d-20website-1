// Admin Account Management Service
import { User } from "@/hooks/useUserAuth";

export interface AdminAccount {
  email: string;
  level: "super_admin" | "admin" | "moderator";
  permissions: string[];
  createdAt: string;
  lastLogin: string;
}

class AdminAccountService {
  private adminAccounts: AdminAccount[] = [];

  constructor() {
    this.initializeAdminAccounts();
  }

  /**
   * Initialize default admin accounts
   */
  private initializeAdminAccounts(): void {
    // Set head admin account
    const headAdmin: AdminAccount = {
      email: "haynes.d1993@yahoo.com",
      level: "super_admin",
      permissions: [
        "view_all_users",
        "edit_all_users",
        "delete_users",
        "view_analytics",
        "manage_products",
        "manage_sales",
        "system_settings",
        "ai_monitoring",
        "financial_reports",
      ],
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    this.adminAccounts = [headAdmin];
    this.saveAdminAccounts();

    // Ensure head admin user exists in user system
    this.ensureHeadAdminUser();
  }

  /**
   * Ensure head admin user exists in the user system
   */
  private ensureHeadAdminUser(): void {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const existingAdmin = users.find(
        (u: any) => u.email === "haynes.d1993@yahoo.com",
      );

      if (!existingAdmin) {
        const adminUser = {
          id: "admin_haynes_d1993",
          name: "Daniel Haynes",
          email: "haynes.d1993@yahoo.com",
          username: "dan_haynes_admin",
          password: "Dh011799",
          phone: "",
          address: "",
          membershipLevel: "premium",
          memberSince: new Date().toISOString(),
          totalSales: 0,
          totalPurchases: 0,
          salesCount: 0,
          purchaseCount: 0,
          productCount: 0,
          rating: 5.0,
          favoriteProducts: [],
          favoriteUsers: [],
          profileImage:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          bio: "Head Administrator - Platform Owner and Developer",
          joinDate: new Date().toISOString(),
          lastActive: new Date().toISOString(),
          status: "active",
          verified: true,
          isAdmin: true,
          adminLevel: "super_admin",
          paymentInfo: {
            paypalEmail: "haynes.d1993@yahoo.com",
            cashAppTag: "$DanHaynes",
          },
        };

        users.push(adminUser);
        localStorage.setItem("users", JSON.stringify(users));
        console.log("Head admin user created successfully");
      } else {
        // Update existing admin user properties
        existingAdmin.isAdmin = true;
        existingAdmin.adminLevel = "super_admin";
        existingAdmin.verified = true;
        if (!existingAdmin.name || existingAdmin.name === "Unknown") {
          existingAdmin.name = "Daniel Haynes";
        }
        localStorage.setItem("users", JSON.stringify(users));
        console.log("Head admin user updated");
      }
    } catch (error) {
      console.error("Error ensuring head admin user:", error);
    }
  }

  /**
   * Check if email is admin
   */
  public isAdmin(email: string): boolean {
    return this.adminAccounts.some(
      (admin) => admin.email.toLowerCase() === email.toLowerCase(),
    );
  }

  /**
   * Get admin account by email
   */
  public getAdminAccount(email: string): AdminAccount | null {
    return (
      this.adminAccounts.find(
        (admin) => admin.email.toLowerCase() === email.toLowerCase(),
      ) || null
    );
  }

  /**
   * Create template account (Sarah Johnson)
   */
  public createTemplateAccount(): User {
    const templateUser: User = {
      id: "template_sarah_johnson",
      name: "Sarah Johnson",
      email: "sarah.johnson@template.com",
      username: "sarah_johnson_demo",
      phone: "(555) 123-4567",
      address: "123 Demo Street, Sample City, ST 12345",
      membershipLevel: "member",
      memberSince: "2023-01-15T00:00:00.000Z",
      totalSales: 2450.75,
      totalPurchases: 890.5,
      salesCount: 18,
      purchaseCount: 12,
      productCount: 25,
      rating: 4.8,
      favoriteProducts: ["demo-product-1", "demo-product-2", "demo-product-3"],
      favoriteUsers: ["demo-user-1"],
      profileImage:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      bio: "Template account showcasing platform features. Fashion enthusiast and small business owner selling vintage and handmade items.",
      joinDate: "2023-01-15T00:00:00.000Z",
      lastActive: new Date().toISOString(),
      status: "active",
      verified: true,
      paymentInfo: {
        paypalEmail: "sarah.demo@paypal.com",
        cashAppTag: "$SarahDemo",
      },
      preferences: {
        notifications: true,
        marketing: true,
        publicProfile: true,
      },
    };

    return templateUser;
  }

  /**
   * Create admin user account
   */
  public createAdminUserAccount(email: string): User {
    const adminUser: User = {
      id: `admin_${Date.now()}`,
      name: "Admin Account",
      email: email,
      username: `admin_${email.split("@")[0]}`,
      membershipLevel: "premium",
      memberSince: new Date().toISOString(),
      totalSales: 0,
      totalPurchases: 0,
      salesCount: 0,
      purchaseCount: 0,
      productCount: 0,
      rating: 5.0,
      favoriteProducts: [],
      favoriteUsers: [],
      profileImage:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      bio: "System Administrator Account",
      joinDate: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      status: "active",
      verified: true,
      paymentInfo: {},
      preferences: {
        notifications: true,
        marketing: false,
        publicProfile: false,
      },
    };

    return adminUser;
  }

  /**
   * Initialize system accounts
   */
  public initializeSystemAccounts(): { adminUser: User; templateUser: User } {
    const adminUser = this.createAdminUserAccount("haynes.d1993@yahoo.com");
    const templateUser = this.createTemplateAccount();

    // Load existing users
    const existingUsers = JSON.parse(
      localStorage.getItem("allUsers") || "[]",
    ) as User[];

    // Check if admin user already exists
    const adminExists = existingUsers.some(
      (u) => u.email === "haynes.d1993@yahoo.com",
    );
    const templateExists = existingUsers.some(
      (u) => u.email === "sarah.johnson@template.com",
    );

    let updatedUsers = [...existingUsers];

    if (!adminExists) {
      updatedUsers.push(adminUser);
    }

    if (!templateExists) {
      updatedUsers.push(templateUser);
    }

    // Save updated users with quota management
    this.saveUsersWithQuotaManagement(updatedUsers);

    return { adminUser, templateUser };
  }

  /**
   * Validate admin login
   */
  public validateAdminLogin(
    email: string,
    password: string,
  ): {
    valid: boolean;
    admin?: AdminAccount;
    error?: string;
  } {
    // Check if it's the head admin
    if (
      email.toLowerCase() === "haynes.d1993@yahoo.com" &&
      password === "Dh011799"
    ) {
      const admin = this.getAdminAccount(email);
      if (admin) {
        // Update last login
        admin.lastLogin = new Date().toISOString();
        this.saveAdminAccounts();

        return {
          valid: true,
          admin,
        };
      }
    }

    return {
      valid: false,
      error: "Invalid admin credentials",
    };
  }

  /**
   * Check admin permissions
   */
  public hasPermission(email: string, permission: string): boolean {
    const admin = this.getAdminAccount(email);
    return admin ? admin.permissions.includes(permission) : false;
  }

  /**
   * Save admin accounts
   */
  private saveAdminAccounts(): void {
    try {
      localStorage.setItem("adminAccounts", JSON.stringify(this.adminAccounts));
    } catch (error) {
      console.error("Error saving admin accounts:", error);
    }
  }

  /**
   * Load admin accounts
   */
  private loadAdminAccounts(): void {
    try {
      const saved = localStorage.getItem("adminAccounts");
      if (saved) {
        this.adminAccounts = JSON.parse(saved);
      }
    } catch (error) {
      console.error("Error loading admin accounts:", error);
    }
  }
}

export default new AdminAccountService();
