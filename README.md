# EB Tecnologia & Soluções

Site institucional e portfólio da EB Tecnologia & Soluções. Apresenta os serviços de
tecnologia para empresas, a experiência de Evandro Batista e projetos desenvolvidos.

## Conteúdo

- Soluções em segurança da informação, nuvem, suporte, redes e consultoria em T.I.
- Apresentação profissional e habilidades técnicas.
- Projetos em destaque com links para demonstrações.
- Contato pelo WhatsApp e Instagram, além de links para GitHub e LinkedIn.

## Tecnologias

- Next.js 13
- React 18
- TypeScript
- Tailwind CSS
- Lucide React

## Executar localmente

Requer Node.js e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Verificações e produção

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` inicia o servidor de produção após a geração do build.

## Personalização

- Conteúdo, serviços, projetos e links de contato: `app/page.tsx`
- Metadados do site: `app/layout.tsx`
- Estilos globais: `app/globals.css`
- Logotipo: `public/LogoEB.png`
- Fotos dos serviços: `public/services/` ([Licença Unsplash](https://unsplash.com/license), gratuita inclusive para fins comerciais)
