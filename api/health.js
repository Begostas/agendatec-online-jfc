// Endpoint de verificação de disponibilidade do banco Supabase.
// Executa apenas uma LEITURA simples (não insere, não atualiza, não exclui).
// Utiliza somente a chave pública (anon). Nenhuma credencial privilegiada
// (service_role) é utilizada ou exposta.
//
// Uso: chamadas periódicas (ex.: 1x a cada 24h) por um serviço externo de
// monitoramento, para reduzir o risco de pausa do projeto Supabase gratuito
// por inatividade. Esta solução NÃO garante que o projeto nunca entre em pausa.
import { createClient } from '@supabase/supabase-js';

// Preferir variáveis de ambiente; fallback para os valores públicos já usados
// pelo restante do projeto (chave anon, não privilegiada).
const supabaseUrl = process.env.SUPABASE_URL || 'https://nlcbvdlvkmomrtmrdrqb.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5sY2J2ZGx2a21vbXJ0bXJkcnFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0ODM1NjksImV4cCI6MjA3MDA1OTU2OX0.Ql9FUmGU-pDrSVdHXQiQC_sOpEjPQyLJR5_n9KlhJ68';

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'GET') {
        return res.status(405).json({ ok: false, error: 'Método não permitido' });
    }

    const executadoEm = new Date().toISOString();

    if (!supabaseUrl || !supabaseAnonKey) {
        return res.status(500).json({
            ok: false,
            database: 'supabase',
            error: 'Credenciais do Supabase não configuradas',
            executadoEm
        });
    }

    try {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);

        // Leitura real e mínima: apenas verifica se o banco responde.
        const { error } = await supabase
            .from('agendamentos')
            .select('id')
            .limit(1);

        if (error) {
            console.error('Health check: erro ao consultar o Supabase:', error.message);
            return res.status(500).json({
                ok: false,
                database: 'supabase',
                error: error.message,
                executadoEm
            });
        }

        return res.status(200).json({
            ok: true,
            servico: 'AgendaTec',
            database: 'supabase',
            executadoEm
        });
    } catch (erro) {
        console.error('Health check: erro inesperado:', erro);
        return res.status(500).json({
            ok: false,
            database: 'supabase',
            error: erro.message,
            executadoEm
        });
    }
}
