# FinCalc v0.4.2 — execução local

Commit original: 37f4d12c968cf587722216d0dc01c37bd16a7e81

Todos os arquivos versionados foram copiados sem alterações. Este documento é o único acréscimo.

## Executar

1. Descompacte o ZIP.
2. Abra a pasta FinCalc-v0.4.2 no terminal ou no VS Code.
3. Com Python 3 instalado, execute:
   `python -m http.server 8000 --directory dist`
   (em Linux/macOS pode ser necessário usar python3).
4. Abra http://localhost:8000 no navegador.

Alternativamente, use um servidor estático como Live Server apontando para dist/index.html.
Não há etapa de build, dependências npm nem cadastro.

## Testes

Com Node.js instalado, na raiz do projeto:
```
node tests/advanced.cjs
node tests/calc.cjs
node tests/finance.cjs
node tests/ipca.cjs
```

## Organização

- dist/: HTML, CSS, JavaScript, traduções português/inglês e recursos integrados.
- tests/: testes automatizados.
- .openai/hosting.json: manifesto original de hospedagem no Sites.

O IPCA automático depende de acesso à internet. Histórico, favoritos e preferências
são locais ao navegador e à origem do site: os dados pessoais já gravados no site
publicado não acompanham este ZIP. O service worker desta versão desativa caches
legados; não é uma implementação completa de PWA.

Nenhuma credencial, configuração Git local ou dado pessoal foi incluído.
