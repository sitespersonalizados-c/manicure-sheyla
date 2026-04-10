function confirmarAgendamento() {
    const nome = document.getElementById('nome_cliente').value.trim();
    const servico = document.getElementById('servico_escolhido').value;
    const dataInput = document.getElementById('data_cliente').value;
    const horaInput = document.getElementById('hora_cliente').value;
    const numero = "5512987077759";

    if (!nome || !servico || !dataInput || !horaInput) {
        alert("Por favor, preencha todos os dados!");
        return;
    }

    // 📅 Formatar data para padrão BR
    const [ano, mes, dia] = dataInput.split("-");
    const dataBr = `${dia}/${mes}/${ano}`;

    // ⏰ Formatar hora (fica mais bonito)
    const horaFormatada = horaInput.slice(0, 5);

    const mensagem = encodeURIComponent(
        `Novo Agendamento - Manicure Sheyla\n\n` +
        `Cliente: ${nome}\n` +
        `Servico: ${servico}\n` +
        `Data: ${dataBr}\n` +
        `Hora: ${horaFormatada}`
    );

    window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
}

function verificarOrientacao() {
    const largura = window.innerWidth;
    const altura = window.innerHeight;

    if (largura < 1024 && largura > altura) {
        // celular deitado
        document.documentElement.classList.add('bloquear-rotacao');
    } else {
        document.documentElement.classList.remove('bloquear-rotacao');
    }
}

// roda ao abrir
verificarOrientacao();

// roda ao girar
window.addEventListener('resize', verificarOrientacao);