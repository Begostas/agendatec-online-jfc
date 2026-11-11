# Sistema de Agendamento de Espaços e Equipamentos Tecnológicos

## Descrição

Este é um sistema de agendamento de espaços e equipamentos tecnológicos para uso escolar. A aplicação permite que professores agendem espaços e equipamentos como Sala de Informática, Lousas Digitais, Caixas de Som e Microfones, respeitando as regras de horário da instituição e evitando conflitos de agendamento.

O sistema utiliza uma API serverless no Vercel para armazenar os agendamentos, permitindo acesso de qualquer dispositivo com conexão à internet.

## Funcionalidades

- Formulário de agendamento com validação de campos
- Seleção de espaços e equipamentos tecnológicos
- Calendário para escolha de data (não permite datas passadas)
- Seleção de horários respeitando o período escolar (7h-17h)
- Limitação de agendamento de 2 horas por dia
- Prevenção de agendamentos simultâneos do mesmo equipamento
- Prevenção de agendamentos de duas lousas simultaneamente
- Limitação de um agendamento por professor por dia
- Visualização dos agendamentos em uma tabela
- Armazenamento dos agendamentos em API serverless
- Tema escuro para melhor visualização
- Remoção automática de agendamentos com mais de 15 dias
- Funcionamento offline com sincronização quando online

## Regras de Agendamento

- Horário escolar: 7h às 17h (período completo)
- Não é possível agendar antes das 7h ou após as 17h
- Máximo de 2 horas de agendamento por dia
- Não é permitido agendar duas lousas simultaneamente
- Cada professor pode fazer apenas um agendamento por dia

## Como Usar

1. Preencha seus dados pessoais (Nome, Turma e Contato)
2. Selecione o equipamento desejado
3. Escolha a data do agendamento
4. Selecione o horário de início e término (respeitando o limite de 2 horas)
5. Opcionalmente, deixe uma mensagem
6. Clique em "Registrar Agendamento"

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- API Serverless com Node.js
- Vercel para hospedagem
- GitHub para controle de versão
- LocalStorage como fallback para funcionamento offline

## Instalação e Implantação

### Execução Local

Para executar localmente, basta abrir o arquivo `index.html` em qualquer navegador moderno. Os dados serão armazenados no localStorage do navegador.

### Implantação no Vercel com GitHub

1. Crie um repositório no GitHub e faça upload dos arquivos do projeto
2. Crie uma conta no [Vercel](https://vercel.com) (pode usar sua conta GitHub)
3. No dashboard do Vercel, clique em "New Project"
4. Importe o repositório GitHub que contém o projeto
5. Mantenha as configurações padrão (o arquivo `vercel.json` já contém as configurações necessárias)
6. Clique em "Deploy"

Após a implantação, o Vercel fornecerá uma URL para acessar o aplicativo. Cada vez que você fizer um push para o repositório GitHub, o Vercel automaticamente implantará as atualizações.

## Monitoramento periódico do Supabase (evitar pausa por inatividade)

Projetos Supabase no plano gratuito podem entrar em pausa após vários dias sem atividade. Para reduzir esse risco, o projeto expõe um endpoint que executa apenas uma **leitura simples** no banco (sem inserir, atualizar ou excluir dados).

### Endpoint

```
GET https://<seu-projeto>.vercel.app/api/health
```

- Método: `GET` (também aceita `OPTIONS` para CORS).
- Arquivo: `api/health.js` (função serverless no Vercel).
- Não utiliza a chave `service_role` nem qualquer credencial privilegiada — apenas a chave pública (`anon`), que já é utilizada pelo restante do projeto.

Resposta em caso de sucesso (HTTP 200):

```json
{ "ok": true, "servico": "AgendaTec", "database": "supabase", "executadoEm": "2026-01-01T12:00:00.000Z" }
```

Resposta em caso de falha (HTTP 500):

```json
{ "ok": false, "database": "supabase", "error": "mensagem do erro", "executadoEm": "2026-01-01T12:00:00.000Z" }
```

### Variáveis de ambiente (opcionais)

O endpoint usa, se definidas, as variáveis de ambiente abaixo. Caso não existam, utiliza os valores públicos já presentes no projeto.

- `SUPABASE_URL` — URL do projeto Supabase.
- `SUPABASE_ANON_KEY` — chave pública (`anon`).

### Como configurar o serviço externo

A consulta precisa funcionar mesmo sem usuários acessando o sistema, por isso **não** é usada apenas uma rotina `setInterval` no navegador. Configure um serviço externo de monitoramento agendado (uma vez a cada 24 horas):

- **cron-job.org**: criar um cron job do tipo "HTTP", método `GET`, URL `https://<seu-projeto>.vercel.app/api/health`, intervalo diário (ex.: a cada 24h).
- **UptimeRobot**: criar um monitor do tipo "HTTP(s)", URL do endpoint, intervalo de 24 horas.
- **GitHub Actions**: workflow agendado (`schedule` com `cron`) executando um `curl` no endpoint.

Observação: essa solução **reduz** o risco de pausa por inatividade, mas **não garante** que o projeto Supabase nunca entre em pausa.

## Desenvolvido para

Escola de Tecnologia - Sistema de Agendamento de Espaços e Equipamentos