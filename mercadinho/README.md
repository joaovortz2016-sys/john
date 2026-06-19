# 🛒 MercaFácil v2.0 — Sistema de Gestão Completo

Sistema completo de gestão para mercadinhos e assistências técnicas de celular.

## ✅ Módulos do Sistema

### Gestão Comercial
- **PDV (Ponto de Venda)** — Caixa completo com busca de produtos, carrinho, desconto e múltiplas formas de pagamento
- **Controle de Estoque** — Entrada, Saída e Transferência de estoque com histórico completo
- **Notas de Compra** — Entrada de compra com múltiplos produtos, busca dinâmica e somatória em tempo real
- **Histórico de Vendas** — Filtros por período e forma de pagamento

### 🔧 Ordem de Serviço (OS) — NOVO
- Cadastro completo de cliente (nome, telefone, e-mail, CPF/CNPJ)
- Cadastro do aparelho (marca, modelo, IMEI, estado de conservação)
- Checklist de entrada do dispositivo (12 itens verificáveis)
- Problema relatado pelo cliente + diagnóstico técnico
- Orçamento com peças/produtos do estoque + mão de obra + desconto, com somatória automática
- Controle de status: Aberta → Em Análise → Aguardando Aprovação → Em Reparo → Finalizada → Entregue
- Visualização Kanban (por coluna de status) e Lista
- Técnico responsável, datas de entrada/previsão/conclusão
- Histórico completo de alterações (timeline)
- Anexos de fotos do aparelho/comprovantes
- Controle de garantia (dias)
- Assinatura do cliente (pad de assinatura digital)
- **Notificações via WhatsApp** com 1 clique para: abertura da OS, aprovação de orçamento, finalização e aparelho pronto (abre o WhatsApp Web/App com mensagem pré-formatada)

### ↩️ RMA / Trocas — NOVO
- Registro de Troca, Devolução ou Garantia
- Controle de status: Aberto → Em Análise → Aprovado/Recusado → Concluído
- Histórico completo de ocorrências por produto e cliente

### 🚚 Transferência entre Lojas — NOVO
- Cadastro de múltiplas lojas/filiais
- Registro de transferência com débito automático do estoque na loja de origem
- Confirmação de recebimento que credita o estoque na loja de destino
- Cancelamento com estorno automático

### 📈 Relatórios e Análises — NOVO
- Filtros por período: Mensal, Bimestral, Trimestral, Anual ou datas customizadas
- Faturamento total (Vendas PDV + Ordens de Serviço)
- Ticket médio combinado, lucro estimado
- Gráfico de faturamento por dia (linha)
- Top produtos/serviços mais vendidos
- Vendas por forma de pagamento (gráfico de rosca)
- Indicadores específicos de OS

### 📊 Dashboard Gerencial
- Vendas do dia e do mês em tempo real
- Estoque crítico com alertas
- Gráficos de vendas (7 dias) e top produtos
- Últimas vendas

### Outros
- **Cadastro de Clientes** — CPF/CNPJ, telefone, e-mail, endereço e histórico de compras
- **Banco de Dados SQLite** — 16 tabelas, backup/restore, dados persistentes localmente

---

## 🚀 Como Executar (Versão Web — Sem Instalação)

Abra o arquivo `index.html` diretamente no navegador:
- **Chrome / Edge** — Recomendado
- Os dados são salvos automaticamente no `localStorage` do navegador

---

## 💻 Como Instalar como Aplicativo Desktop (Electron)

### Pré-requisitos
- [Node.js](https://nodejs.org) instalado (versão 18+)

### Passos:

```bash
# 1. Entre na pasta
cd mercadinho

# 2. Instale as dependências
npm install

# 3. Execute em modo desenvolvimento
npm start

# 4. Gere o instalador (Windows)
npm run build-win

# 4b. Gere o instalador (Linux)
npm run build-linux

# 4c. Gere o instalador (macOS)
npm run build-mac
```

O instalador será gerado na pasta `dist/`.

---

## 🗄️ Banco de Dados

- Tecnologia: **SQLite** (via sql.js)
- Armazenamento: `localStorage` do navegador / Electron
- Backup: Menu Arquivo → Exportar Backup (gera arquivo `.sqlite`)
- Restore: Configurações → Importar Backup

### Tabelas do sistema:
**Comercial:** `produtos`, `categorias`, `movimentacoes`, `vendas`, `venda_itens`, `notas`, `nota_itens`, `clientes`, `configuracoes`

**Ordem de Serviço:** `ordens_servico`, `os_pecas`, `os_historico`, `os_anexos`

**RMA:** `rma`

**Multi-loja:** `lojas`, `transferencias_lojas`

---

## 📲 Sobre a Automação WhatsApp

O envio de mensagens utiliza o link `wa.me`, que abre o WhatsApp Web ou o aplicativo instalado com a mensagem já preenchida, bastando confirmar o envio com um clique. Esta é a forma mais confiável de automação client-side sem necessidade de credenciais de API de terceiros.

Caso deseje envio 100% automático sem intervenção manual, é necessário integrar a **WhatsApp Business API** (Meta/Twilio), que exige backend próprio e custos de mensageria — disponível como evolução futura do sistema.

---

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| F1 | Dashboard |
| F2 | PDV — Caixa |
| F3 | Ordens de Serviço |
| F4 | Estoque |
| F5 | Relatórios |
| Ctrl+S | Exportar Backup |
| F11 | Tela Cheia |

---

## 📦 Tecnologias

- **Frontend:** HTML5, CSS3, JavaScript puro
- **Banco de Dados:** SQLite (sql.js)
- **Gráficos:** Chart.js
- **Desktop App:** Electron
- **Instalador:** NSIS (Windows), AppImage (Linux), DMG (macOS)
