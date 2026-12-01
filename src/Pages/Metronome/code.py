import time
import framebuf
from machine import Pin, I2C, ADC
import ssd1306

i2c = I2C(1, sda=Pin(6), scl=Pin(7), freq=400000)

SCREEN_WIDTH = 128
SCREEN_HEIGHT = 64
oled = ssd1306.SSD1306_I2C(SCREEN_WIDTH, SCREEN_HEIGHT, i2c, addr=0x3C)

pot = ADC(Pin(27))

led_pins = [Pin(i, Pin.OUT) for i in range(15, 23)]

def map_val(x, in_min, in_max, out_min, out_max):
    """Replicates Arduino map() function"""
    return int((x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min)

while True:

    sensor_val_16bit = pot.read_u16()
    sensor_val = sensor_val_16bit >> 6 

    timer_delay = map_val(sensor_val, 0, 1023, 20, 125)
    bpm = map_val(timer_delay, 20, 125, 160, 60)

    print("BPM:", bpm)

    oled.fill(0)
    
    oled.text("BPM:", 45, 10)
    oled.text(str(bpm), 45, 30)
    oled.text("/min", 45, 45)
    oled.show()

    delay_sec = timer_delay / 1000.0

    for led in led_pins:
        led.value(1)
        time.sleep(delay_sec)
        led.value(0)

    for led in range(reversed(led_pins),-1):
        led.value(1)
        time.sleep(delay_sec)
        led.value(0)