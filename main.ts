
# ----------Settings you can change----------
    LOG_INTERVAL_MIN = 10   # minutes between automatic readings(0.1 = every 6 seconds, good for demos)
    MAX_READINGS = 24       # readings to remember(24 x 10 min = 4 hours)
TEMP_OFFSET = 0         # chip reads warm; compare with a real thermometer, e.g. - 3
#---------------------------------------------

    temps =[]
t_min = 1000
t_max = -1000
last_log = 0

def get_temp():
return temperature() + TEMP_OFFSET

def to_f(c):
return int(round(c * 9 / 5 + 32))

def light_word(level):
if level < 20:
    return "Dark"
if level < 80:
    return "Dim"
if level < 170:
    return "Bright"
return "Sunny"

def log_reading():
global t_min, t_max, last_log
t = get_temp()
temps.append(t)
if len(temps) > MAX_READINGS:
    temps.pop(0)
if t < t_min:
    t_min = t
if t > t_max:
    t_max = t
last_log = running_time()

def show_trend():
if len(temps) < 2:
    display.scroll("Need more data", delay = 70)
return
change = temps[-1] - temps[0]
if change >= 1:
    display.show(Image.ARROW_N)    # warming
elif change <= -1:
display.show(Image.ARROW_S)    # cooling
    else:
display.show(Image.ARROW_E)    # steady
sleep(2000)
display.clear()

display.scroll("Weather", delay = 80)
log_reading()
button_a.was_pressed()   # clear anything pressed during startup
button_b.was_pressed()
accelerometer.was_gesture("shake")

while True:
    # automatic logging
if running_time() - last_log >= LOG_INTERVAL_MIN * 60000:
    log_reading()

a = button_a.was_pressed()
b = button_b.was_pressed()
if a or b:
sleep(300)   # leave time for the second button of an A + B press
a = a or button_a.was_pressed()
b = b or button_b.was_pressed()
if a and b:
display.scroll("Lo " + str(t_min) + " Hi " + str(t_max), delay = 70)
elif a:
c = get_temp()
display.scroll(str(c) + "C " + str(to_f(c)) + "F", delay = 70)
elif b:
level = display.read_light_level()
display.scroll(light_word(level) + " " + str(level), delay = 70)

if accelerometer.was_gesture("shake"):
    show_trend()

sleep(100)