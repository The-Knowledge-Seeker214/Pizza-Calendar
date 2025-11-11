# Running CircleCal Locally

This guide will help you run the CircleCal application on your local computer.

## Prerequisites

Before you begin, ensure you have the following installed on your computer:

- **Node.js**: Version 20.x or higher (developed with v20.19.3)
- **npm**: Version 10.x or higher (developed with v10.8.2)

You can check your current versions by running:
```bash
node --version
npm --version
```

If you need to install or update Node.js and npm, download them from [nodejs.org](https://nodejs.org/).

## Installation Steps

1. **Download/Clone the Repository**
   
   Navigate to the project directory in your terminal:
   ```bash
   cd path/to/circlecal
   ```

2. **Install Dependencies**
   
   Run the following command to install all required packages:
   ```bash
   npm install
   ```
   
   This will install all dependencies listed in `package.json`, including:
   - **Frontend Framework**: React 18.3.1
   - **Backend Server**: Express 4.21.2
   - **Build Tool**: Vite 5.4.20
   - **TypeScript**: 5.6.3
   - **File Processing**: 
     - xlsx (Excel files)
     - papaparse (CSV files)
     - ical.js (iCalendar files)
   - **UI Components**: Radix UI, Shadcn/UI
   - **Styling**: Tailwind CSS
   - **Color Picker**: react-color
   - And many other supporting libraries

## Running the Application

### Development Mode

To run the application in development mode with hot-reloading:

```bash
npm run dev
```

This command:
- Starts an Express server
- Launches Vite development server
- Enables hot module replacement (HMR)
- Runs both frontend and backend on the same port

The application will be available at:
```
http://localhost:5000
```

### Production Build

To create a production-ready build:

```bash
npm run build
```

This command:
- Builds the frontend with Vite (output: `dist/public/`)
- Bundles the backend with esbuild (output: `dist/`)

To run the production build:

```bash
npm start
```

### Type Checking

To check TypeScript types without building:

```bash
npm run check
```

## Environment Configuration

### Port Configuration

By default, the application runs on port **5000**. You can change this by setting the `PORT` environment variable:

**On macOS/Linux:**
```bash
PORT=3000 npm run dev
```

**On Windows (Command Prompt):**
```cmd
set PORT=3000 && npm run dev
```

**On Windows (PowerShell):**
```powershell
$env:PORT=3000; npm run dev
```

### Environment Variables

The application uses the following environment variable:
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (set automatically by npm scripts)

No other environment variables or API keys are required for basic functionality.

## Project Structure

```
circlecal/
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utility functions
│   │   └── main.tsx     # React entry point
│   └── index.html       # HTML template
├── server/              # Backend Express server
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes (minimal, frontend-only app)
│   └── vite.ts          # Vite integration
├── shared/              # Shared types and schemas
│   └── schema.ts        # Data models and color mapping
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── tailwind.config.ts   # Tailwind CSS configuration
```

## No Database Required

CircleCal is a **frontend-only** application that:
- Processes calendar files entirely in the browser
- Does not require any database setup
- Does not persist data between sessions
- Works completely offline after initial load

All file parsing (Excel, CSV, iCalendar) happens client-side using JavaScript libraries.

## Troubleshooting

### Port Already in Use

If you see an error about port 5000 being in use:
1. Stop any other applications using port 5000
2. Or use a different port: `PORT=3000 npm run dev`

### Dependencies Installation Fails

If `npm install` fails:
1. Clear npm cache: `npm cache clean --force`
2. Delete `node_modules/` and `package-lock.json`
3. Run `npm install` again

### Build Errors

If you encounter build errors:
1. Ensure you're using Node.js 20.x or higher
2. Delete `node_modules/` and reinstall: `npm install`
3. Check for TypeScript errors: `npm run check`

## Browser Compatibility

The application works best in modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## File Upload Format

When using the application, your calendar files should include these columns:
- `subject` - Event/activity name
- `startDate` - Date (e.g., 2025-01-15)
- `endDate` - Date (e.g., 2025-01-15)
- `startTime` - Time (e.g., 09:00 AM)
- `endTime` - Time (e.g., 10:30 AM)

Supported file formats:
- Excel: `.xlsx`, `.xls`
- CSV: `.csv`
- iCalendar: `.ics`

## Additional Information

### Development Features
- Hot Module Replacement (HMR) for instant updates
- TypeScript type checking
- Tailwind CSS with JIT compilation
- React Fast Refresh

### Production Features
- Optimized bundle sizes
- Minified JavaScript and CSS
- Tree-shaking for smaller builds
- Server-side rendering of static files

---

For questions or issues, refer to the main `README.md` or `replit.md` documentation.
