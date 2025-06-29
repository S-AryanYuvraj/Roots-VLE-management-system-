import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = 'users';

let client = null;

// Connect to MongoDB
async function connectToDatabase() {
  if (client) {
    return client;
  }
  
  try {
    console.log('Attempting to connect to MongoDB...');
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('Connected to MongoDB successfully');
    return client;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    client = null;
    throw new Error(`Failed to connect to MongoDB: ${error.message}`);
  }
}

// Get database instance
async function getDatabase() {
  try {
    const client = await connectToDatabase();
    return client.db(DB_NAME);
  } catch (error) {
    console.error('Error getting database:', error);
    throw error;
  }
}

// Add a new user to the database
export async function addUser(userData) {
  try {
    console.log('Adding user to database:', { email: userData.email });
    const db = await getDatabase();
    const usersCollection = db.collection('users');
    
    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email: userData.email });
    if (existingUser) {
      console.log('User already exists:', userData.email);
      return { success: false, message: 'User with this email already exists' };
    }
    
    // Add timestamp
    const user = {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const result = await usersCollection.insertOne(user);
    console.log('User added successfully:', result.insertedId);
    
    return {
      success: true,
      user: { ...user, _id: result.insertedId }
    };
  } catch (error) {
    console.error('Error adding user:', error);
    return { success: false, message: `Failed to add user: ${error.message}` };
  }
}

// Find user by email
export async function findUserByEmail(email) {
  try {
    console.log('Finding user by email:', email);
    const db = await getDatabase();
    const usersCollection = db.collection('users');
    
    const user = await usersCollection.findOne({ email: email });
    console.log('User found:', user ? 'Yes' : 'No');
    return user;
  } catch (error) {
    console.error('Error finding user:', error);
    return null;
  }
}

// Get all users
export async function getUsers() {
  try {
    console.log('Getting all users');
    const db = await getDatabase();
    const usersCollection = db.collection('users');
    
    const users = await usersCollection.find({}).toArray();
    console.log('Found users:', users.length);
    return users;
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
}

// Authenticate user (sign in)
export async function authenticateUser(email, password) {
  try {
    console.log('Authenticating user:', email);
    const user = await findUserByEmail(email);
    
    if (!user) {
      console.log('User not found:', email);
      return { success: false, message: 'User not found' };
    }
    
    if (user.password !== password) {
      console.log('Invalid password for user:', email);
      return { success: false, message: 'Invalid password' };
    }
    
    console.log('User authenticated successfully:', email);
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    
    return {
      success: true,
      user: userWithoutPassword
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return { success: false, message: `Authentication failed: ${error.message}` };
  }
}

// Close database connection
export async function closeConnection() {
  if (client) {
    try {
      await client.close();
      console.log('MongoDB connection closed');
    } catch (error) {
      console.error('Error closing MongoDB connection:', error);
    } finally {
      client = null;
    }
  }
} 