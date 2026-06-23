# Sheets Search PWA

A Progressive Web App that uses Google Sheets as a searchable database.

## Setup

### 1. Get Google API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the **Google Sheets API**
4. Create an API key (Credentials → Create API Key)
5. Copy your API key

### 2. Set Up Your Google Sheet

1. Create a new Google Sheet
2. In **Column A**: Add search terms (main search field)
3. In **Column B**: Add corresponding details
4. Share the sheet as **Public** (Anyone with the link can view)
5. Copy the Spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`

### 3. Configure Environment

1. Copy `.env.example` to `.env.local`
2. Fill in your values:
   ```
   VITE_GOOGLE_API_KEY=your_api_key_here
   VITE_SPREADSHEET_ID=your_spreadsheet_id_here
   ```

### 4. Run Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
npm run preview
```

## Features

- 🔍 Real-time search in Column A
- 📄 Display details from Column B on selection
- 📱 Works offline (with cached data)
- 🚀 PWA-ready (can be installed on mobile/desktop)
- ⚡ Fast and lightweight

## Usage

1. Type in the search box to filter entries from your sheet
2. Click on a result to expand and see details
3. Install as a web app on your device (mobile or desktop)

## Troubleshooting

**"Missing VITE_GOOGLE_API_KEY or VITE_SPREADSHEET_ID"**
- Check your `.env.local` file has both values set
- Make sure there are no quotes around the values

**No results appearing**
- Verify your Google Sheet is shared publicly
- Check the API key has access to Google Sheets API
- Ensure data is in columns A and B
