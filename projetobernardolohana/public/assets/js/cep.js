(function () {
    'use strict';

    const campo = document.getElementById('f-lugar');

    if (!campo) return;

    let ultimoCEP = '';
    let consultaAtual = 0;

    campo.addEventListener('input', function () {
        const cep = campo.value.replace(/\D/g, '');

        campo.setCustomValidity('');

        if (cep.length !== 8) {
            ultimoCEP = '';
            consultaAtual++;
            return;
        }

        if (cep === ultimoCEP) return;

        ultimoCEP = cep;
        const id = ++consultaAtual;

        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(resposta => resposta.json())
            .then(dados => {
                if (id !== consultaAtual) return;

                if (campo.value.replace(/\D/g, '') !== cep) return;

                if (dados.erro) {
                    ultimoCEP = '';
                    campo.setCustomValidity('CEP não encontrado.');
                    campo.reportValidity();
                    return;
                }

                const endereco = [
                    dados.logradouro,
                    dados.bairro,
                    dados.localidade,
                    dados.uf
                ].filter(Boolean).join(', ');

                if (endereco) {
                    campo.value = endereco;
                }
            })
            .catch(erro => {
                ultimoCEP = '';
                console.error('Erro no ViaCEP:', erro);
            });
    });
})();
