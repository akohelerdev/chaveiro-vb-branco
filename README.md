<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/07317e21-c952-459d-9451-a65488103e09

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Regra Obrigatória de Avaliações (Site Novo)
- Sempre que um novo site for criado a partir deste projeto, o sistema entende automaticamente que é um site novo e deve alterar/randomizar **todas** as avaliações do Google (nomes dos avaliadores e variações naturais dos depoimentos em data.ts e randLandingData.ts), garantindo zero nomes repetidos entre sites e linguagem coloquial focada na marca (ex.: "meu Jeep", "meu carro", "Commander", "Grand Cherokee").
