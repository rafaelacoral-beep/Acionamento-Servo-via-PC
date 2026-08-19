#include <Servo.h>

// Pinos dos componentes
const int PIN_SERVO = 9;
const int PIN_LED   = 2;

Servo meuServo;

void setup() {
  Serial.begin(9600);
  
  meuServo.attach(PIN_SERVO);
  pinMode(PIN_LED, OUTPUT);
  
  // Posição inicial: 0 graus e LED desligado
  meuServo.write(0);
  digitalWrite(PIN_LED, LOW);
}

void loop() {
  if (Serial.available() > 0) {
    char comando = Serial.read();
    
    // Ignora quebras de linha
    if (comando == '\n' || comando == '\r') {
      return;
    }

    if (comando == '1') { // Ativar / Giro para 180°
      meuServo.write(180);
      digitalWrite(PIN_LED, HIGH);
    } 
    else if (comando == '2') { // Desativar / Recuo para 0°
      meuServo.write(0);
      digitalWrite(PIN_LED, LOW);
    }
  }
}