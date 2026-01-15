// This is a utility to help manage users during development
export const updateUsersInLocalStorage = (users) => {
  localStorage.setItem('cryptoUsers', JSON.stringify(users));
};

export const getUsersFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem('cryptoUsers') || '[]');
};

export const resetToDefaultUsers = () => {
  const defaultUsers = [
    {
      "id": 1,
      "username": "crypto_user1",
      "name": "John Crypto",
      "walletId": "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
      "password": "password123"
    },
    {
      "id": 2,
      "username": "blockchain_bob",
      "name": "Bob Blockchain",
      "walletId": "0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2",
      "password": "securepass456"
    }
  ];
  
  localStorage.setItem('cryptoUsers', JSON.stringify(defaultUsers));
  return defaultUsers;
};