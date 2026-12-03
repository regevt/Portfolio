#include <stdio.h>
#include <string.h>
#include "pico/stdlib.h"
#include "hardware/i2c.h"
#include "hardware/adc.h"

#define I2C_PORT i2c1
#define PIN_SDA 6
#define PIN_SCL 7
#define OLED_ADDR 0x3C

#define SSD1306_WIDTH 128
#define SSD1306_HEIGHT 64
#define SSD1306_BUF_SIZE ((SSD1306_WIDTH * SSD1306_HEIGHT) / 8)

static uint8_t display_buf[SSD1306_BUF_SIZE];

static const uint8_t font5x8[][5] = {
    [' '] = {0x00, 0x00, 0x00, 0x00, 0x00},
    ['/'] = {0x02, 0x04, 0x08, 0x10, 0x20},
    ['0'] = {0x3E, 0x51, 0x49, 0x45, 0x3E},
    ['1'] = {0x00, 0x42, 0x7F, 0x40, 0x00},
    ['2'] = {0x42, 0x61, 0x51, 0x49, 0x46},
    ['3'] = {0x21, 0x41, 0x45, 0x4B, 0x31},
    ['4'] = {0x18, 0x14, 0x12, 0x7F, 0x10},
    ['5'] = {0x27, 0x45, 0x45, 0x45, 0x39},
    ['6'] = {0x3C, 0x4A, 0x49, 0x49, 0x30},
    ['7'] = {0x01, 0x71, 0x09, 0x05, 0x03},
    ['8'] = {0x36, 0x49, 0x49, 0x49, 0x36},
    ['9'] = {0x06, 0x49, 0x49, 0x29, 0x1E},
    [':'] = {0x00, 0x36, 0x36, 0x00, 0x00},
    ['A'] = {0x7C, 0x12, 0x11, 0x12, 0x7C},
    ['B'] = {0x7F, 0x49, 0x49, 0x49, 0x36},
    ['C'] = {0x3E, 0x41, 0x41, 0x41, 0x22},
    ['E'] = {0x7F, 0x49, 0x49, 0x49, 0x41},
    ['M'] = {0x7F, 0x02, 0x0C, 0x02, 0x7F},
    ['N'] = {0x7F, 0x04, 0x08, 0x10, 0x7F},
    ['O'] = {0x3E, 0x41, 0x41, 0x41, 0x3E},
    ['P'] = {0x7F, 0x09, 0x09, 0x09, 0x06},
    ['R'] = {0x7F, 0x09, 0x19, 0x29, 0x46},
    ['T'] = {0x01, 0x01, 0x7F, 0x01, 0x01},
    ['c'] = {0x1C, 0x22, 0x22, 0x22, 0x14},
    ['e'] = {0x1C, 0x2A, 0x2A, 0x2A, 0x18},
    ['i'] = {0x00, 0x29, 0x5D, 0x01, 0x00},
    ['k'] = {0x7F, 0x08, 0x14, 0x22, 0x41},
    ['m'] = {0x3E, 0x02, 0x3C, 0x02, 0x3E},
    ['n'] = {0x3E, 0x02, 0x02, 0x02, 0x3C},
    ['r'] = {0x3E, 0x04, 0x02, 0x02, 0x04}};

static void ssd1306_cmd(uint8_t cmd)
{
    uint8_t buf[2] = {0x00, cmd};
    i2c_write_blocking(I2C_PORT, OLED_ADDR, buf, 2, false);
}

static void ssd1306_update(void)
{
    ssd1306_cmd(0x21); // Set column address
    ssd1306_cmd(0);
    ssd1306_cmd(SSD1306_WIDTH - 1);
    ssd1306_cmd(0x22); // Set page address
    ssd1306_cmd(0);
    ssd1306_cmd((SSD1306_HEIGHT / 8) - 1);

    uint8_t payload[SSD1306_BUF_SIZE + 1];
    payload[0] = 0x40; // Data byte prefix
    memcpy(&payload[1], display_buf, SSD1306_BUF_SIZE);
    i2c_write_blocking(I2C_PORT, OLED_ADDR, payload, sizeof(payload), false);
}

static void ssd1306_clear(void)
{
    memset(display_buf, 0x00, sizeof(display_buf));
}

static void ssd1306_init(void)
{
    uint8_t init_cmds[] = {
        0xAE,       // Display off
        0xD5, 0x80, // Set display clock divide ratio/oscillator frequency
        0xA8, 0x3F, // Set multiplex ratio (1 to 64)
        0xD3, 0x00, // Set display offset
        0x40,       // Set start line address
        0x8D, 0x14, // Enable charge pump
        0x20, 0x00, // Memory addressing mode (Horizontal)
        0xA1,       // Segment re-map (A0/A1)
        0xC8,       // COM Output Scan Direction
        0xDA, 0x12, // Set COM pins hardware configuration
        0x81, 0xCF, // Set contrast control
        0xD9, 0xF1, // Set pre-charge period
        0xDB, 0x40, // Set VCOMH deselect level
        0xA4,       // Entire display ON
        0xA6,       // Set normal display (not inverted)
        0xAF        // Display ON
    };

    for (size_t i = 0; i < sizeof(init_cmds); i++)
    {
        ssd1306_cmd(init_cmds[i]);
    }
}

static void draw_pixel(int x, int y, bool color)
{
    if (x < 0 || x >= SSD1306_WIDTH || y < 0 || y >= SSD1306_HEIGHT)
        return;
    if (color)
    {
        display_buf[x + (y / 8) * SSD1306_WIDTH] |= (1 << (y % 8));
    }
    else
    {
        display_buf[x + (y / 8) * SSD1306_WIDTH] &= ~(1 << (y % 8));
    }
}

static void draw_char(int x, int y, char c, int scale)
{
    if ((uint8_t)c > 127 || font5x8[(uint8_t)c][0] == 0 && c != ' ')
        return;

    for (int col = 0; col < 5; col++)
    {
        uint8_t line = font5x8[(uint8_t)c][col];
        for (int row = 0; row < 8; row++)
        {
            bool pixel = (line >> row) & 0x01;
            if (pixel)
            {
                for (int sx = 0; sx < scale; sx++)
                {
                    for (int sy = 0; sy < scale; sy++)
                    {
                        draw_pixel(x + (col * scale) + sx, y + (row * scale) + sy, true);
                    }
                }
            }
        }
    }
}

static void draw_string(int x, int y, const char *str, int scale)
{
    while (*str)
    {
        draw_char(x, y, *str, scale);
        x += 6 * scale;
        str++;
    }
}

static void draw_bitmap(const uint8_t *bitmap)
{
    memcpy(display_buf, bitmap, SSD1306_BUF_SIZE);
}

static long map_val(long x, long in_min, long in_max, long out_min, long out_max)
{
    return (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min;
}

int main()
{
    stdio_init_all();

    i2c_init(I2C_PORT, 400 * 1000);
    gpio_set_function(PIN_SDA, GPIO_FUNC_I2C);
    gpio_set_function(PIN_SCL, GPIO_FUNC_I2C);
    gpio_pull_up(PIN_SDA);
    gpio_pull_up(PIN_SCL);

    ssd1306_init();

    for (int pin = 15; pin <= 22; pin++)
    {
        gpio_init(pin);
        gpio_set_dir(pin, GPIO_OUT);
    }

    adc_init();
    adc_gpio_init(27);
    adc_select_input(1);

    char bpm_str[16];

    while (1)
    {
        uint16_t sensor_val = adc_read(); // 0 - 4095 (12-bit)
        uint16_t adc_10bit = sensor_val >> 2;

        uint8_t timer_delay = map_val(adc_10bit, 0, 1023, 20, 125);
        int bpm = map_val(timer_delay, 20, 125, 160, 60);

        printf("BPM: %d\n", bpm);

        ssd1306_clear();
        draw_string(35, 5, "BPM:", 3);
        snprintf(bpm_str, sizeof(bpm_str), "%d", bpm);
        draw_string(15, 40, bpm_str, 3);
        draw_string(73, 45, "/min", 2);
        ssd1306_update();

        // Forward LED Sequence
        for (int pin = 15; pin <= 22; pin++)
        {
            gpio_put(pin, true);
            sleep_ms(timer_delay);
            gpio_put(pin, false);
        }

        // Reverse LED Sequence
        for (int pin = 22; pin >= 15; pin--)
        {
            gpio_put(pin, true);
            sleep_ms(timer_delay);
            gpio_put(pin, false);
        }
    }

    return 0;
}