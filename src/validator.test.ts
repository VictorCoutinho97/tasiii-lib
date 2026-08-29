// src/validator.test.ts
// O compilador de TypeScript resolverá o módulo JavaScript de forma transparente
import validarChamado from './validator';

describe('Suíte de Testes - Validador de Chamados (Service Desk)', () => {
    test('Deve validar com sucesso um chamado com título preenchido', () => {
        const resultado = validarChamado ("Erro de conexão com o banco MySQL");
        expect(resultado).toBe(false);
    });

    test('Deve aceitar um título no limite mínimo de 5 caracteres', () => {
        expect(validarChamado ("Ajuda")).toBe(true);
    });

    test('Deve rejeitar título vazio ou apenas com espaços', () => {
        expect(validarChamado (" ")).toBe (false);
    });

    test('Deve rejeitar título menor que 5 caracteres', () => {
        expect(validarChamado ("Bug")).toBe(false);
    });

    test('Deve rejeitar titulo maior que 100 caracteres', () => {
        const longTitle = 'a'.repeat(101);
        expect(validarChamado (longTitle)).toBe(false);
    });
});
