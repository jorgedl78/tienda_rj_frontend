# Garments Component - Backend Integration

## Overview
The Garments component has been adapted to work with backend data instead of static mock data.

## Features
- **API Integration**: Fetches garments from backend API
- **Loading States**: Shows loading indicator while fetching data
- **Error Handling**: Displays error messages with retry functionality
- **CRUD Operations**: Supports creating new garments via API
- **Filtering**: Client-side filtering of garments
- **Responsive Design**: Grid layout that adapts to screen size

## API Endpoints Expected
The component expects the following backend endpoints:

- `GET /api/garments` - Fetch all garments
- `POST /api/garments` - Create a new garment
- `GET /api/garments/:id` - Fetch a specific garment
- `PUT /api/garments/:id` - Update a garment
- `DELETE /api/garments/:id` - Delete a garment

## Data Structure
Each garment should have the following structure:
```json
{
  "id": "number",
  "name": "string",
  "size": "string",
  "state": "string",
  "type": "string",
  "provider": "string"
}
```

## Configuration
Set the API URL using environment variables:
```bash
REACT_APP_API_URL=http://your-backend-url/api
```

Or modify `src/config/api.js` to change the default URL.

## Usage
The component automatically loads garments when mounted and provides:
- Add new garments functionality
- Filter garments by name, size, state, type, and provider
- Error handling with retry options
- Loading states for better UX

