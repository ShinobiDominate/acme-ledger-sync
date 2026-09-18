# Deployment

Copy `.env.example` to `.env` and fill in the values, then `docker compose up -d`.

The service talks to Postgres and, for summaries, to the model relay configured
by `OPENAI_BASE_URL`. Without the relay set it calls the provider directly.
