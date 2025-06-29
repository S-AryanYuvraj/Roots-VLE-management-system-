# Troubleshooting Guide

## Common Errors and Solutions

### 1. MongoDB Connection Issues

**Error**: "Failed to connect to MongoDB" or "MongoDB connection failed"

**Solutions**:
- Make sure MongoDB is running locally: `mongod`
- Check if MongoDB is installed and running on the correct port (27017)
- Verify your MongoDB connection string in `.env.local`:
  ```
  MONGODB_URI=mongodb://localhost:27017
  ```

**Test MongoDB Connection**:
- Visit: `http://localhost:3000/api/test-db`
- Should return success message with collections list

### 2. Environment Variables Issues

**Error**: "Environment variables not found"

**Solutions**:
- Create `.env.local` file in the frontend directory
- Add required environment variables:
  ```
  MONGODB_URI=mongodb://localhost:27017
  NODE_ENV=development
  ```

**Test Environment**:
- Visit: `http://localhost:3000/api/test-env`
- Should show environment variables status

### 3. Authentication Errors

**Error**: "Employee not found in approved list"

**Solutions**:
- Use only approved employee emails from the list:
  - john.doe@reachingroots.org
  - jane.smith@reachingroots.org
  - rajesh.kumar@reachingroots.org
  - priya.sharma@reachingroots.org
  - amit.patel@reachingroots.org

**Error**: "User with this email already exists"

**Solutions**:
- Use a different email or try signing in instead
- Check if the user was already registered

### 4. React/Next.js Errors

**Error**: "Hydration mismatch" or "useRouter" errors

**Solutions**:
- Clear browser cache and reload
- Restart the development server: `npm run dev`
- Check browser console for specific error messages

### 5. API Endpoint Errors

**Error**: "500 Internal Server Error"

**Solutions**:
- Check server console for detailed error messages
- Verify all required files exist in the correct locations
- Ensure MongoDB is running and accessible

## Testing Steps

### 1. Test MongoDB Connection
```bash
# Start MongoDB (if not running)
mongod

# Test connection via API
curl http://localhost:3000/api/test-db
```

### 2. Test Environment Variables
```bash
# Check environment
curl http://localhost:3000/api/test-env
```

### 3. Test Registration
1. Go to `http://localhost:3000/auth`
2. Click "Sign Up"
3. Use approved employee data:
   - Email: john.doe@reachingroots.org
   - Phone: +91-9876543210
   - Fill other fields
4. Submit and check for success message

### 4. Test Sign-In
1. Go to `http://localhost:3000/auth`
2. Use registered user credentials
3. Submit and check for redirect to dashboard

## Debug Mode

To enable detailed logging:

1. Check browser console for client-side errors
2. Check terminal/server console for server-side errors
3. Use the test endpoints to verify connections

## Common File Locations

- Authentication page: `/app/auth/page.js`
- API endpoints: `/app/api/auth/`
- MongoDB utilities: `/lib/mongoDb.js`
- Employee verification: `/lib/employeeAuth.js`
- Auth context: `/lib/authContext.js`

## Reset Database

If you need to reset the database:

1. Stop the application
2. Delete the MongoDB database:
   ```bash
   mongo
   use reachingroots
   db.dropDatabase()
   ```
3. Restart the application
4. Register users again

## Still Having Issues?

1. Check the browser console for JavaScript errors
2. Check the server console for Node.js errors
3. Verify all files are in the correct locations
4. Ensure all dependencies are installed: `npm install`
5. Try clearing browser cache and cookies 