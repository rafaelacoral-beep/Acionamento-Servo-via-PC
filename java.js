let port = null;
let writer = null;

const btnConnect = document.getElementById('btnConnect');
const statusText = document.getElementById('statusText');
const btnOn = document.getElementById('btnOn');
const btnOff = document.getElementById('btnOff');
const ledIndicator = document.getElementById('ledIndicator');

btnConnect.addEventListener('click', async () => {
  // 1. Verifica se o navegador suporta Web Serial
  if (!('serial' in navigator)) {
    alert('A Web Serial API não é suportada neste navegador.\n\nUtilize o Google Chrome ou Microsoft Edge no computador.');
    return;
  }

  try {
    // 2. Solicita a porta COM ao usuário
    port = await navigator.serial.requestPort();
    
    // 3. Abre a comunicação a 9600 baud
    await port.open({ baudRate: 9600 });

    // 4. Configura o transmissor de texto
    const textEncoder = new TextEncoderStream();
    textEncoder.readable.pipeTo(port.writable);
    writer = textEncoder.writable.getWriter();

    // 5. Atualiza a interface
    statusText.innerText = 'Conectado!';
    statusText.className = 'status-online';
    btnConnect.disabled = true;
    
    btnOn.disabled = false;
    btnOff.disabled = false;

  } catch (err) {
    console.error('Erro de Conexão:', err);
    alert('Erro ao conectar: ' + err.message + '\n\nCertifique-se de que o Monitor Serial da IDE do Arduino está FECHADO.');
  }
});

// Envia o caractere de comando para a placa
async function sendCommand(command) {
  if (writer) {
    try {
      await writer.write(command);
    } catch (err) {
      console.error('Erro ao enviar dados:', err);
    }
  }
}

// Ações dos botões
btnOn.addEventListener('click', () => {
  sendCommand('1');
  ledIndicator.classList.add('active');
});

btnOff.addEventListener('click', () => {
  sendCommand('2');
  ledIndicator.classList.remove('active');
});