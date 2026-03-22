# Gabriel's English Adventure! 🚀

An educational web app to help a 4th grader study for their English exam, based on the "Look 3" textbook (Units 1 and 4). It features a study section and an interactive AI-powered exam.

## Local Development

1.  Make sure you have Node.js installed.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your environment variables:
    Create a `.env` file in the root directory and add your Gemini API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```
4.  Start the server:
    ```bash
    node server.js
    ```
5.  Open your browser and navigate to `http://localhost:8080`

## Deployment to Google Cloud Run

To deploy this app to Google Cloud Run, follow these steps:

1.  **Install the Google Cloud CLI** (`gcloud`) and authenticate:
    ```bash
    gcloud auth login
    ```

2.  **Set your Google Cloud Project:**
    ```bash
    gcloud config set project YOUR_PROJECT_ID
    ```

3.  **Deploy using Cloud Run source deployment:**
    This command will build the Docker container and deploy it in one step.
    ```bash
    gcloud run deploy gabriels-english-app \
      --source . \
      --region us-central1 \
      --allow-unauthenticated \
      --set-env-vars="GEMINI_API_KEY=your_api_key_here"
    ```
    *(Note: For better security, consider using Google Secret Manager for the API key in a production environment, but setting it via environment variable works for this simple setup).*

4.  Once deployed, `gcloud` will output a URL. Visit that URL to see the app live!
