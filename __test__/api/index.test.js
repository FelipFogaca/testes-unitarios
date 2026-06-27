import app from '../../src/index.js';
import request from 'supertest';
import { describe, it, expect } from '@jest/globals';

describe('Testes da API - Endpoint somar - Post /api/somar', () => {

    it("#CT01 - Dois números positivos, 2 e 95 ", async () => {
        const body = { num1: 2, num2: 95 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(97);
    });

    it("#CT02 -  Deve somar o primeiro número negativo -5 e o segundo número positivo 10, retornar 5", async () => {
        const body = { num1: -5, num2: 10 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(5);
    });

    it("#CT03 - Deve somar o primeiro número positivo 10 e o segundo número negativo -5, retornar 5", async () => {
        const body = { num1: 10, num2: -5 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(5);
    });

    it("#CT04 - Deve somar dois números negativos, primeiro -5 e o segundo -10, retornar -15", async () => {
        const body = { num1: -5, num2: -10 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-15);
    });

    it("#CT05 - Deve somar dois números positivos decimais 0.5 e 1.7, retornar 2.2", async () => {
        const body = { num1: 0.5, num2: 1.7 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(2.2);
    });

    it("#CT06 - Deve somar um número e uma letra, com o primeiro parâmetro 'a' e o segundo 1, retornar erro", async () => {
        const body = { num1: "a", num2: 1 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT07 - Deve somar um número e uma letra, com o primeiro parâmetro 1 e o segundo 'a', retornar erro", async () => {
        const body = { num1: 1, num2: "a" };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Informe somente números');
    });

    it("#CT08 - Deve somar o primeiro parâmetro 0 e o segundo parâmetro 1, retornar 1", async () => {
        const body = { num1: 0, num2: 1 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(1);
    });

    it("#CT09 - Deve somar o primeiro parâmetro 1 e o segundo parâmetro 0, retornar 1", async () => {
        const body = { num1: 1, num2: 0 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(1);
    });

    it("##CT10 - Deve retornar erro quando o primeiro parâmetro estiver vazio", async () => {
        const body = { num1: "", num2: 1 };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT11 - Deve retornar erro quando o segundo parâmetro estiver vazio", async () => {
        const body = { num1: 1, num2: "" };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT12 - Deve retornar erro quando ambos os parâmetros estiverem vazios", async () => {
        const body = { num1: "", num2: "" };
        const response = await request(app).post("/api/somar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });
})

describe('Testes da API - Endpoint subtrair - Post /api/subtrair', () => {

    it("#CT13 - Deve subtrair dois números positivos, primeiro parâmetro 2 e segundo parâmetro 95, retornar -93", async () => {
        const body = { num1: 2, num2: 95 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-93);
    });

    it("#CT14 - Deve subtrair dois números, primeiro parâmetro -5 e segundo parâmetro 10, retornar -15", async () => {
        const body = { num1: -5, num2: 10 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-15);
    });

    it("#CT15 - Deve subtrair dois números, primeiro parâmetro 10 e segundo parâmetro -5, retornar 15", async () => {
        const body = { num1: 10, num2: -5 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(15);
    });

    it("#CT16 - Deve subtrair dois números negativos, primeiro parâmetro -5 e segundo parâmetro -10, retornar 5", async () => {
        const body = { num1: -5, num2: -10 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(5);
    });

    it("#CT17 - Deve subtrair dois números positivos decimais, primeiro parâmetro 0.5 e segundo parâmetro 1.7, retornar -1.2", async () => {
        const body = { num1: 0.5, num2: 1.7 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-1.2);
    });

    it("#CT18 - Deve subtrair um número e uma letra, com o primeiro parâmetro 'a' e o segundo 1, retornar erro", async () => {
        const body = { num1: "a", num2: 1 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT19 - Deve subtrair um número e uma letra, com o primeiro parâmetro 1 e o segundo 'a', retornar erro", async () => {
        const body = { num1: 1, num2: "a" };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT20 - Deve subtrair dois números, primeiro parâmetro 0 e segundo parâmetro 1, retornar -1", async () => {
        const body = { num1: 0, num2: 1 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-1);
    });

    it("#CT21 - Deve subtrair dois números, primeiro parâmetro 1 e segundo parâmetro 0, retornar 1", async () => {
        const body = { num1: 1, num2: 0 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(1);
    });


    it("#CT22 - Deve retornar erro quando o primeiro parâmetro estiver vazio", async () => {
        const body = { num1: "", num2: 1 };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT23 - Deve retornar erro quando o segundo parâmetro estiver vazio", async () => {
        const body = { num1: 1, num2: "" };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT24 - Deve retornar erro quando ambos os parâmetros estiverem vazios", async () => {
        const body = { num1: "", num2: "" };
        const response = await request(app).post("/api/subtrair").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });
});

describe('Testes da API - Endpoint multiplicar - Post /api/multiplicar', () => {

    it("#CT25 - Deve multiplicar dois números positivos, primeiro parâmetro 2 e segundo parâmetro 95, retornar 190", async () => {
        const body = { num1: 2, num2: 95 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(190);
    });

    it("#CT26 - Deve multiplicar dois números, primeiro parâmetro -5 e segundo parâmetro 10, retornar -50", async () => {
        const body = { num1: -5, num2: 10 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-50);
    });

    it("#CT27 - Deve multiplicar dois números, primeiro parâmetro 10 e segundo parâmetro -5, retornar -50", async () => {
        const body = { num1: 10, num2: -5 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-50);
    });

    it("#CT28 - Deve multiplicar dois números negativos, primeiro parâmetro -5 e segundo parâmetro -10, retornar 50", async () => {
        const body = { num1: -5, num2: -10 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(50);
    });

    it("#CT29 - Deve multiplicar dois números decimais, primeiro parâmetro 0.5 e segundo parâmetro 1.7, retornar 0.85", async () => {
        const body = { num1: 0.5, num2: 1.7 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0.85);
    });

    it("#CT30 - Deve multiplicar um número e uma letra, com o primeiro parâmetro 'a' e o segundo 1, retornar erro", async () => {
        const body = { num1: "a", num2: 1 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT31 - Deve multiplicar um número e uma letra, com o primeiro parâmetro 1 e o segundo 'a', retornar erro", async () => {
        const body = { num1: 1, num2: "a" };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT32 - Deve multiplicar dois números, primeiro parâmetro 0 e segundo parâmetro 1, retornar 0", async () => {
        const body = { num1: 0, num2: 1 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0);
    });

    it("#CT33 - Deve multiplicar dois números, primeiro parâmetro 1 e segundo parâmetro 0, retornar 0", async () => {
        const body = { num1: 1, num2: 0 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0);
    });

    it("#CT34 - Deve retornar erro quando o primeiro parâmetro estiver vazio", async () => {
        const body = { num1: "", num2: 1 };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT35 - Deve retornar erro quando o segundo parâmetro estiver vazio", async () => {
        const body = { num1: 1, num2: "" };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT36 - Deve retornar erro quando ambos os parâmetros estiverem vazios", async () => {
        const body = { num1: "", num2: "" };
        const response = await request(app).post("/api/multiplicar").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

});


describe('Testes da API - Endpoint dividir - Post /api/dividir', () => {

    it("#CT37 - Deve dividir dois números positivos, primeiro parâmetro 7 e segundo parâmetro 2, retornar 3.5", async () => {
        const body = { num1: 7, num2: 2 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(3.5);
    });

    it("#CT38 - Deve dividir dois números, sendo o primeiro parâmetro -5 e segundo parâmetro 10, retornar -0.5", async () => {
        const body = { num1: -5, num2: 10 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-0.5);
    });

    it("#CT39 - Deve dividir dois números, sendo o primeiro parâmetro 10 e segundo parâmetro -5, retornar -2", async () => {
        const body = { num1: 10, num2: -5 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(-2);
    });

    it("#CT40 - Deve dividir dois números, sendo o primeiro parâmnetro -5 e segundo parâmetro -10, retornar 0.5", async () => {
        const body = { num1: -5, num2: -10 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0.5);
    });

    it("#CT41 - Deve dividir dois números positivos decimais, sendo o primeiro parâmetro 0.5 e segundo parâmetro 1.7, retornar 0.29411764705882354", async () => {
        const body = { num1: 0.5, num2: 1.7 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0.29411764705882354);
    });

    it("#CT42 - Deve dividir um número e uma letra, sendo o primeiro parâmetro 'a' e o segundo 1, retornar erro", async () => {
        const body = { num1: "a", num2: 1 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT43 - Deve dividir um número e uma letra, sendo o primeiro parâmetro 1 e o segundo 'a', retornar erro", async () => {
        const body = { num1: 1, num2: "a" };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT44 - Deve dividir dois números, sendo o primeiro parâmetro 0 e o segundo 1, retornar 0", async () => {
        const body = { num1: 0, num2: 1 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0);
    });

    it("#CT45 - Deve dividir dois números, sendo o primeiro parâmetro 1 e o segundo 0, retornar erro", async () => {
        const body = { num1: 1, num2: 0 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Não é possível dividir por zero");
    });

    it("#CT46 - Deve retornar erro quando o primeiro parâmetro estiver vazio", async () => {
        const body = { num1: "", num2: 1 };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT47 - Deve retornar erro quando o segundo parâmetro estiver vazio", async () => {
        const body = { num1: 1, num2: "" };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT48 - Deve retornar erro quando ambos os parâmetros estiverem vazios", async () => {
        const body = { num1: "", num2: "" };
        const response = await request(app).post("/api/dividir").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });
});

describe('Testes da API - Endpoint Raiz quadrada - Post /api/raiz-quadrada', () => {

    it("#CT49 - Deve retornar erro quando o parâmetro estiver vazio", async () => {
        const body = { num: "" };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT50 - Deve acusar erro ao enviar um parâmetro negativo, por exemplo, -2", async () => {
        const body = { num: -2 };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números positivos!");
    });

    it("#CT51 - Chamar a função e enviar como parâmetro o número 0, o resultado deve ser 0", async () => {
        const body = { num: 0 };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0);
    });

    it("#CT52 - Chamar a função e enviar como parâmetro uma letra, 'a', deve retornar erro", async () => {
        const body = { num: "a" };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT53 - Chamar a função e enviar como parâmetro o número decimal, 0.16, o resultado deve ser 0.4", async () => {
        const body = { num: 0.16 };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0.4);
    });

    it("#CT54 - Chamar a função e enviar como parâmetro o número 4, o resultado deve ser 2", async () => {
        const body = { num: 4 };
        const response = await request(app).post("/api/raiz-quadrada").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(2);
    });
});

describe('Testes da API - Endpoint Potência - Post /api/potencia', () => {
    it("#CT55 - Deve retornar erro quando ambos os parâmetros estiverem vazios", async () => {
        const body = { num1: "", num2: "" };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT56 - Deve retornar erro quando o primeiro parâmetro estiver vazio", async () => {
        const body = { num1: "", num2: 1 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT57 - Deve retornar erro quando o segundo parâmetro estiver vazio", async () => {
        const body = { num1: 1, num2: "" };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe('Envie todos os campos!');
    });

    it("#CT58 - Deve retornar erro quando o primeiro parâmetro for uma letra e o segundo for um número", async () => {
        const body = { num1: "a", num2: 1 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT59 - Deve retornar erro quando o primeiro parâmetro for um número e o segundo for uma letra", async () => {
        const body = { num1: 1, num2: "a" };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(500);
        expect(response.body.error).toBe("Informe somente números");
    });

    it("#CT60 - Ao realizar a potência de dois números, sendo o primeiro parâmetro 2 e o segundo 2, o resultado deve ser 4", async () => {
        const body = { num1: 2, num2: 2 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(4);
    });

    it("#CT61 - Ao realizar a potência de dois números, sendo o primeiro parâmetro 2 e o segundo -2, o resultado deve ser 0.25", async () => {
        const body = { num1: 2, num2: -2 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0.25);
    });

    it("#CT62 - Ao realizar a potência de dois números, sendo o primeiro parâmetro -2 e o segundo 2, o resultado deve ser 4", async () => {
        const body = { num1: -2, num2: 2 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(4);
    });

    it("#CT63 - Ao realizar a potência de dois números, sendo o primeiro parâmetro 2 e o segundo 0, o resultado deve ser 1", async () => {
        const body = { num1: 2, num2: 0 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(1);
    });

    it("#CT64 - Ao realizar a potência de dois números, sendo o primeiro parâmetro 0 e o segundo 2, o resultado deve ser 0", async () => {
        const body = { num1: 0, num2: 2 };
        const response = await request(app).post("/api/potencia").send(body);

        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(0);
    });

});