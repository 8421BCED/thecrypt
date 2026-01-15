// User Service with local storage management
class UserService {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    this.users = this.loadUsersFromStorage();
  }

  // Load users from localStorage or initialize with default
  loadUsersFromStorage() {
    const storedUsers = localStorage.getItem('cryptoUsers');
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
    
    // If no stored users, use initial users from import
    const initialUsers = [
      {
        id: 1,
        username: "crypto_user1",
        name: "John Crypto",
        walletId: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
        password: "password123"
      },
      {
        id: 2,
        username: "blockchain_bob",
        name: "Bob Blockchain",
        walletId: "0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2",
        password: "securepass456"
      }
    ];
    
    localStorage.setItem('cryptoUsers', JSON.stringify(initialUsers));
    return initialUsers;
  }

  // Save users to localStorage
  saveUsersToStorage() {
    localStorage.setItem('cryptoUsers', JSON.stringify(this.users));
  }

  // Sign up new user
  signup(userData) {
    // Check if username already exists
    if (this.users.find(u => u.username === userData.username)) {
      throw new Error('Username already exists');
    }

    // Check if wallet ID already exists
    if (this.users.find(u => u.walletId === userData.walletId)) {
      throw new Error('Wallet ID already registered');
    }

    // Create new user with auto-increment ID
    const newUser = {
      id: this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1,
      username: userData.username,
      name: userData.name,
      walletId: userData.walletId,
      password: userData.password
    };

    // Add to users array
    this.users.push(newUser);
    
    // Save to localStorage
    this.saveUsersToStorage();
    
    // Also update JSON file for persistence
    this.updateUsersJsonFile();
    
    return newUser;
  }

  // Login user
  login(username, password) {
    const user = this.users.find(u => 
      u.username === username && u.password === password
    );

    if (!user) {
      throw new Error('Invalid username or password');
    }

    this.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    return user;
  }

  // Logout user
  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  // Get current logged in user
  getCurrentUser() {
    return this.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.currentUser;
  }

  // Get all users
  getAllUsers() {
    return this.users;
  }

  // Update user data
  updateUser(userId, updatedData) {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    // Keep the password if not provided in update
    const currentPassword = this.users[userIndex].password;
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updatedData,
      password: updatedData.password || currentPassword
    };

    // Update current user if it's the same user
    if (this.currentUser && this.currentUser.id === userId) {
      this.currentUser = this.users[userIndex];
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }

    // Save changes
    this.saveUsersToStorage();
    this.updateUsersJsonFile();
    
    return this.users[userIndex];
  }

  // Delete user
  deleteUser(userId) {
    this.users = this.users.filter(u => u.id !== userId);
    this.saveUsersToStorage();
    this.updateUsersJsonFile();
    
    // Logout if current user is deleted
    if (this.currentUser && this.currentUser.id === userId) {
      this.logout();
    }
  }

  // Update the JSON file (for development)
  updateUsersJsonFile() {
    // In a real app, this would be an API call
    console.log('Users updated. Total users:', this.users.length);
    
    // For development, we can simulate updating a file
    // In production, this would be a backend API call
    const jsonString = JSON.stringify(this.users, null, 2);
    
    // Create a blob and download link (for demo purposes)
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Export users to JSON file
  exportUsersToJson() {
    const dataStr = JSON.stringify(this.users, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    return dataUri;
  }
}

// Create and export singleton instance
const userServiceInstance = new UserService();
export default userServiceInstance;