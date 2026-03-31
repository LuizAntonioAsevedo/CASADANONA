const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:3000' : '';

function fazerPedido() {
    window.location.href = 'cardapio.html';
}

function pedir(prato) {
    fetch(`${API_BASE}/api/pedidos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prato })
    })
        .then(async (res) => {
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.erro || 'Não foi possível enviar o pedido.');
            }

            alert(`${data.mensagem} 🍽️\nPrato: ${data.pedido.prato}`);
        })
        .catch((err) => {
            console.error(err);
            alert('Erro ao conectar com o servidor de pedidos.');
        });
}

function enviarContato(event) {
    event.preventDefault();

    const nome = document.getElementById('nome')?.value.trim();
    const mensagem = document.getElementById('mensagem')?.value.trim();

    fetch(`${API_BASE}/api/contato`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome, mensagem })
    })
        .then(async (res) => {
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.erro || 'Não foi possível enviar a mensagem.');
            }

            alert(`Obrigado, ${data.nome}! Sua mensagem foi recebida.`);
            event.target.reset();
        })
        .catch((err) => {
            console.error(err);
            alert('Erro ao enviar a mensagem de contato.');
        });
}

function carregarPedidos() {
    const listaPedidos = document.getElementById('listaPedidos');

    if (!listaPedidos) {
        return;
    }

    fetch(`${API_BASE}/api/pedidos`)
        .then(async (res) => {
            const data = await res.json();

            if (!res.ok) {
                throw new Error('Não foi possível carregar os pedidos.');
            }

            if (!data.length) {
                listaPedidos.innerHTML = '<li>Nenhum pedido recebido ainda.</li>';
                return;
            }

            listaPedidos.innerHTML = data
                .map((pedido) => `<li><strong>Pedido #${pedido.id}</strong> — ${pedido.prato}</li>`)
                .join('');
        })
        .catch((err) => {
            console.error(err);
            listaPedidos.innerHTML = '<li>Erro ao carregar pedidos.</li>';
        });
}

document.addEventListener('DOMContentLoaded', carregarPedidos);