"""Line-art cover illustrations for What is the Best posts (Horizon style).
Canvas 1600x900. Keep subjects inside x 250-1350, y 170-740 so both the 4:3 card crop
and the 21:9 story crop show them."""
import math, json, sys, os

INK = '#1A1A1A'; CORAL = '#E8613C'; SUN = '#F6C453'; FOREST = '#2F5D50'; PAPER = '#FBFAF7'
BG = {'sand': '#F2E7D8', 'sage': '#DDE6E1', 'butter': '#F6E3B4', 'clay': '#E9D7BF'}

def rays(cx, cy, r1, r2, n=8, start=0, color=INK, w=6, only_top=False):
    out = []
    for i in range(n):
        a = math.radians(start + i * 360 / n)
        if only_top and math.sin(a) > 0.05:
            continue
        out.append(f'<line x1="{cx+r1*math.cos(a):.1f}" y1="{cy+r1*math.sin(a):.1f}" x2="{cx+r2*math.cos(a):.1f}" y2="{cy+r2*math.sin(a):.1f}" stroke="{color}" stroke-width="{w}" stroke-linecap="round"/>')
    return ''.join(out)

def sun(cx, cy, r, ray=True):
    s = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{CORAL}"/>'
    if ray:
        s += rays(cx, cy, r + 18, r + 42, 8, 22.5)
    return s

def arcs(cx, cy, radii, color=CORAL, op=(0.18, 0.28, 0.4)):
    return ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{color}" stroke-opacity="{o}" stroke-width="4"/>' for r, o in zip(radii, op))

def horizon(y=700, x1=120, x2=1480):
    return f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'

def Lw(w): return f'fill="none" stroke="{INK}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'
L = Lw(7)

ART = {}

# 1 Manifesto — question mark with a sun for its dot, rising on the horizon
ART['what-is-the-best-thing-that-could-happen'] = ('sand', f'''
{arcs(800, 700, (420, 330, 240))}
<circle cx="800" cy="700" r="150" fill="{SUN}" fill-opacity="0.55"/>
{horizon()}
<path d="M690 330 a112 112 0 1 1 168 96 c-38 22-58 46-58 88 v34" {Lw(16)}/>
<circle cx="800" cy="626" r="30" fill="{CORAL}"/>
{rays(800, 626, 48, 74, 6, 210, only_top=True)}
''', 'Line drawing of a large question mark whose dot is a small coral sun rising on the horizon')

# 2 How to ask — morning coffee with steam and a small sun
ART['how-to-be-more-hopeful-every-day'] = ('butter', f'''
{sun(800, 250, 42)}
<path d="M745 440 c-34-40 34-62 0-104" {L}/>
<path d="M845 440 c-34-40 34-62 0-104" {L}/>
<path d="M640 480 h320 v110 a110 110 0 0 1 -110 110 h-100 a110 110 0 0 1 -110 -110 z" {L}/>
<path d="M960 515 h34 a48 48 0 0 1 0 96 h-44" {L}/>
<path d="M560 735 h480" {L}/>
''', 'Line drawing of a steaming cup of coffee with a small coral sun rising above it')

# 3 Hard conversation — two chairs facing, sun between
ART['how-to-prepare-for-a-difficult-conversation'] = ('sand', f'''
<circle cx="800" cy="380" r="95" fill="none" stroke="{SUN}" stroke-width="8"/>
<circle cx="800" cy="380" r="56" fill="{CORAL}"/>
<path d="M420 560 h160 M430 560 V365 M432 560 V710 M570 560 V710" {L}/>
<path d="M1020 560 h160 M1170 560 V365 M1030 560 V710 M1168 560 V710" {L}/>
<path d="M715 610 h170 M800 610 V710" {L}/>
<path d="M755 610 v-34 h34 v34" {Lw(5)}/>
{horizon(712, 300, 1300)}
''', 'Line drawing of two chairs facing each other across a small table, with a sun between them')

# 4 New city — skyline and an open door spilling light
ART['how-to-make-friends-in-a-new-city'] = ('sand', f'''
<path d="M250 700 V570 h90 V480 h80 V610 h70 V440 h100 V700" {L}/>
<path d="M1350 700 V560 h-90 V470 h-80 V600 h-70 V430 h-100 V700" {L}/>
<path d="M700 700 L900 700 L1010 760 L590 760 z" fill="{SUN}" fill-opacity="0.75"/>
<rect x="700" y="370" width="200" height="330" fill="{SUN}"/>
<rect x="700" y="370" width="200" height="330" {L}/>
<path d="M700 370 L630 405 V735 L700 700" fill="{PAPER}"/><path d="M700 370 L630 405 V735 L700 700" {L}/>
<circle cx="648" cy="560" r="8" fill="{INK}"/>
{sun(800, 250, 36)}
{horizon(700, 120, 1480)}
''', 'Line drawing of a city skyline with an open door in the middle spilling warm light')

# 5 30-day challenge — calendar with checks
cal = []
for i in range(28):
    cx = 575 + (i % 7) * 75; cy = 400 + (i // 7) * 72
    if i < 11:
        cal.append(f'<path d="M{cx-14} {cy} l10 11 l20 -22" {Lw(6)}/>')
    elif i == 11:
        cal.append(f'<circle cx="{cx}" cy="{cy}" r="20" fill="{CORAL}"/>')
    else:
        cal.append(f'<circle cx="{cx}" cy="{cy}" r="16" fill="none" stroke="{INK}" stroke-width="4" stroke-opacity="0.45"/>')
ART['30-day-best-thing-challenge'] = ('butter', f'''
<rect x="520" y="270" width="560" height="430" rx="22" fill="{PAPER}"/>
<rect x="520" y="270" width="560" height="430" rx="22" {L}/>
<path d="M520 345 H1080" {L}/>
<path d="M620 245 v55 M980 245 v55" {L}/>
{''.join(cal)}
{sun(1170, 250, 34)}
''', 'Line drawing of a monthly calendar with the first days checked off and today circled in coral')

# 6 Morning prompts — open notebook, pencil, rising sun
ART['morning-journal-prompts'] = ('sand', f'''
{arcs(800, 430, (300, 230, 160))}
<circle cx="800" cy="430" r="95" fill="{CORAL}"/>
<path d="M800 440 C720 400 600 400 500 430 V700 C600 670 720 670 800 710 z" fill="{PAPER}"/>
<path d="M800 440 C880 400 1000 400 1100 430 V700 C1000 670 880 670 800 710 z" fill="{PAPER}"/>
<path d="M800 440 C720 400 600 400 500 430 V700 C600 670 720 670 800 710 z" {L}/>
<path d="M800 440 C880 400 1000 400 1100 430 V700 C1000 670 880 670 800 710 z" {L}/>
<path d="M560 500 h170 M560 550 h170 M560 600 h120 M870 500 h170 M870 550 h110" {Lw(5)} stroke-opacity="0.55"/>
<path d="M960 640 L1150 450 l26 26 L986 666 z M960 640 l-12 38 l38 -12" {L}/>
{horizon(735, 300, 1300)}
''', 'Line drawing of an open notebook and pencil in front of a coral sun rising')

# 7 Difficult people — cactus in bloom
ART['seeing-the-best-in-difficult-people'] = ('sage', f'''
<path d="M760 590 V370 a40 40 0 0 1 80 0 V590" {L}/>
<path d="M760 480 h-36 a32 32 0 0 1 -32 -32 V400" {L}/>
<path d="M840 510 h36 a32 32 0 0 0 32 -32 V440" {L}/>
<path d="M785 420 l-14 -8 M815 460 l14 -8 M785 520 l-14 -8 M815 560 l14 -8 M706 425 l-14 4 M894 465 l14 4" {Lw(4)}/>
<circle cx="800" cy="318" r="22" fill="{SUN}"/>
{''.join(f'<circle cx="{800+30*math.cos(math.radians(a)):.1f}" cy="{318+30*math.sin(math.radians(a)):.1f}" r="16" fill="{CORAL}"/>' for a in range(0, 360, 60))}
<circle cx="800" cy="318" r="14" fill="{SUN}"/>
<path d="M690 590 h220 v28 h-220 z" fill="{PAPER}"/>
<path d="M690 590 h220 v28 h-220 z" {L}/>
<path d="M705 618 L730 725 H870 L895 618" {L}/>
{horizon(727, 400, 1200)}
''', 'Line drawing of a spiky cactus in a pot with a coral flower blooming on top')

# 8 Dinner questions — plate, fork, knife, speech bubble
ART['dinner-table-questions'] = ('sage', f'''
<circle cx="760" cy="520" r="160" fill="{PAPER}"/>
<circle cx="760" cy="520" r="160" {L}/>
<circle cx="760" cy="520" r="108" {Lw(4)} stroke-opacity="0.5"/>
<path d="M545 400 V650 M520 400 v70 a25 25 0 0 0 50 0 v-70 M545 400 v70" {L}/>
<path d="M975 650 V400 c40 30 40 110 0 140" {L}/>
<path d="M900 230 h250 a40 40 0 0 1 40 40 v70 a40 40 0 0 1 -40 40 h-150 l-50 40 v-40 h-50 a40 40 0 0 1 -40 -40 v-70 a40 40 0 0 1 40 -40 z" fill="{SUN}"/>
<path d="M900 230 h250 a40 40 0 0 1 40 40 v70 a40 40 0 0 1 -40 40 h-150 l-50 40 v-40 h-50 a40 40 0 0 1 -40 -40 v-70 a40 40 0 0 1 40 -40 z" {L}/>
<path d="M995 280 a30 30 0 1 1 46 26 c-10 6-16 12-16 24" {L}/>
<circle cx="1025" cy="352" r="7" fill="{INK}"/>
''', 'Line drawing of a dinner plate with a fork and knife and a yellow speech bubble holding a question mark')

# 9 Listening — two teacups, steam rising together
def cup(x):
    return (f'<path d="M{x} 540 h220 v70 a90 90 0 0 1 -90 90 h-40 a90 90 0 0 1 -90 -90 z" fill="{PAPER}"/>'
            f'<path d="M{x} 540 h220 v70 a90 90 0 0 1 -90 90 h-40 a90 90 0 0 1 -90 -90 z" {L}/>'
            f'<path d="M{x+220} 565 h26 a36 36 0 0 1 0 72 h-34" {L}/>'
            f'<path d="M{x-40} 725 h300" {L}/>')
ART['how-to-listen-without-fixing'] = ('sage', f'''
{cup(520)}{cup(860)}
<path d="M630 520 c-30-50 40-70 20-120 c-14-36 40-60 150-110" {L}/>
<path d="M970 520 c30-50 -40-70 -20-120 c14-36 -40-60 -150-110" {L}/>
<circle cx="800" cy="260" r="40" fill="{CORAL}"/>
''', 'Line drawing of two teacups side by side whose steam rises and meets at a small coral sun')

# 10 Family table — long table, chairs, pie, hanging lamp
chairs = ''.join(f'<path d="M{x} 560 V450 a45 45 0 0 1 90 0 V560" {L}/>' for x in (420, 560, 1000, 1140))
ART['talking-with-family-you-disagree-with'] = ('sage', f'''
<path d="M800 150 V250" {L}/>
<path d="M730 310 L760 250 H840 L870 310 z" fill="{PAPER}"/>
<path d="M730 310 L760 250 H840 L870 310 z" {L}/>
<path d="M650 320 Q800 440 950 320" fill="{SUN}" fill-opacity="0.5"/>
{chairs}
<path d="M700 545 a100 34 0 0 1 200 0 z" fill="{CORAL}"/>
<path d="M700 545 a100 34 0 0 1 200 0 z" {L}/>
<path d="M735 528 l40 17 M780 515 l50 30 M830 515 l40 25" {Lw(4)}/>
<path d="M360 560 H1240 M400 560 V710 M1200 560 V710" {L}/>
''', 'Line drawing of a long family table with chairs, a pie in the middle and a warm hanging lamp above')

# 11 Messy house — open door, welcome mat, laundry basket
ART['hosting-when-your-house-is-messy'] = ('butter', f'''
<rect x="860" y="300" width="230" height="400" fill="{SUN}"/>
<rect x="860" y="300" width="230" height="400" {L}/>
<path d="M860 300 L800 330 V725 L860 700" fill="{PAPER}"/>
<path d="M860 300 L800 330 V725 L860 700" {L}/>
<circle cx="818" cy="520" r="8" fill="{INK}"/>
<rect x="845" y="708" width="270" height="26" rx="6" fill="{CORAL}"/>
<path d="M440 540 L660 540 L638 705 L462 705 z" fill="{PAPER}"/>
<path d="M440 540 L660 540 L638 705 L462 705 z" {L}/>
<path d="M470 590 h160 M480 645 h140 M520 545 v155 M580 545 v155" {Lw(4)} stroke-opacity="0.5"/>
<path d="M470 540 c10-50 60-60 80-20 c20-50 80-40 90 0" {L}/>
<path d="M690 700 c10-30 40-30 46 -4 c4 18 30 22 40 6" {Lw(6)}/>
{horizon(735, 300, 1300)}
''', 'Line drawing of an overflowing laundry basket next to an open front door with a coral welcome mat')

# 12 One pot — soup pot, steam, ladle
ART['easy-dinner-party-ideas'] = ('butter', f'''
<path d="M720 410 c-30-40 30-60 0-100 M800 400 c-30-40 30-60 0-100 M880 410 c-30-40 30-60 0-100" {L}/>
<path d="M905 505 L1030 300" {L}/>
<circle cx="1030" cy="296" r="10" fill="{INK}"/>
<ellipse cx="800" cy="505" rx="205" ry="24" fill="{CORAL}"/>
<path d="M595 505 h410 v135 a60 60 0 0 1 -60 60 h-290 a60 60 0 0 1 -60 -60 z" fill="{PAPER}"/>
<path d="M595 505 h410 v135 a60 60 0 0 1 -60 60 h-290 a60 60 0 0 1 -60 -60 z" {L}/>
<path d="M575 505 h450" {L}/>
<path d="M595 545 h-40 M1005 545 h40" {Lw(10)}/>
<path d="M640 735 h320 M680 760 h240" {L}/>
''', 'Line drawing of a big soup pot with a ladle and three curls of steam rising')

# 13 First text — phone with message bubbles
ART['how-to-invite-friends-over-text'] = ('butter', f'''
<rect x="680" y="210" width="240" height="480" rx="38" fill="{PAPER}"/>
<rect x="680" y="210" width="240" height="480" rx="38" {L}/>
<path d="M770 240 h60" {Lw(5)}/>
<rect x="705" y="300" width="150" height="52" rx="22" {Lw(5)}/>
<rect x="745" y="380" width="150" height="52" rx="22" fill="{CORAL}"/>
<rect x="705" y="460" width="110" height="52" rx="22" fill="{SUN}"/>
<rect x="705" y="460" width="110" height="52" rx="22" {Lw(5)}/>
<path d="M770 650 h60" {Lw(5)}/>
{sun(1190, 250, 40)}
<path d="M640 330 q-22 30 0 60 M612 310 q-36 50 0 100 M960 330 q22 30 0 60 M988 310 q36 50 0 100" {Lw(5)}/>
''', 'Line drawing of a phone showing a text conversation with coral and yellow message bubbles and a small sun')

# 14 Hard season — window with rain, candle glowing on the sill
rain = ''.join(f'<path d="M{x} {y} l-22 46" {Lw(4)} stroke-opacity="0.5"/>' for x, y in [(330,260),(420,330),(360,430),(470,480),(300,540),(1130,250),(1230,320),(1170,420),(1280,470),(1110,540),(520,250),(1060,350)])
ART['hosting-during-a-hard-season'] = ('sage', f'''
{rain}
<rect x="600" y="230" width="400" height="390" fill="{PAPER}"/>
<rect x="600" y="230" width="400" height="390" {L}/>
<path d="M800 230 V620 M600 425 H1000" {Lw(5)}/>
<circle cx="800" cy="500" r="92" fill="{SUN}" fill-opacity="0.6"/>
<rect x="780" y="520" width="40" height="100" fill="{PAPER}"/>
<rect x="780" y="520" width="40" height="100" {L}/>
<path d="M800 470 c18 18 18 38 0 48 c-18 -10 -18 -30 0 -48 z" fill="{CORAL}"/>
<path d="M560 620 H1040" {Lw(9)}/>
''', 'Line drawing of a rainy window with a single candle glowing warmly on the windowsill')

# 15 Porch night — porch, string lights, two chairs
bulbs = ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="{SUN}" stroke="{INK}" stroke-width="3"/>' for x, y in [(450,363),(520,375),(590,372),(660,358),(940,358),(1010,372),(1080,375),(1150,363)])
ART['porch-party-ideas'] = ('sand', f'''
<path d="M330 300 H1270" {Lw(9)}/>
<path d="M390 300 V640 M1210 300 V640" {L}/>
<path d="M390 330 Q595 410 800 330 Q1005 410 1210 330" {Lw(4)}/>
{bulbs}
<path d="M300 640 H1300 M360 675 H1240 M420 710 H1180" {L}/>
<path d="M560 640 V540 a40 40 0 0 1 80 0 V640 M545 590 h110" {L}/>
<path d="M960 640 V540 a40 40 0 0 1 80 0 V640 M945 590 h110" {L}/>
<path d="M760 640 v-70 h80 v70 M740 570 h120" {L}/>
<rect x="780" y="520" width="40" height="50" rx="8" fill="{CORAL}"/>
''', 'Line drawing of a front porch with string lights, two chairs and a jar of lemonade on a small table')

# 16 Say it out loud — speech bubble holding a sun
ART['how-to-encourage-someone'] = ('clay', f'''
<path d="M560 240 h480 a70 70 0 0 1 70 70 v220 a70 70 0 0 1 -70 70 h-300 l-110 90 v-90 h-70 a70 70 0 0 1 -70 -70 v-220 a70 70 0 0 1 70 -70 z" fill="{PAPER}"/>
<path d="M560 240 h480 a70 70 0 0 1 70 70 v220 a70 70 0 0 1 -70 70 h-300 l-110 90 v-90 h-70 a70 70 0 0 1 -70 -70 v-220 a70 70 0 0 1 70 -70 z" {L}/>
<circle cx="800" cy="420" r="78" fill="{CORAL}"/>
{rays(800, 420, 100, 135, 12, 0)}
''', 'Line drawing of a large speech bubble with a bright coral sun inside it')

# 17 Small wins — cupcake with one candle and confetti
conf = ''.join(f'<rect x="{x}" y="{y}" width="34" height="14" rx="4" fill="{c}" transform="rotate({r} {x} {y})"/>' for x, y, c, r in [(480,300,CORAL,20),(560,220,SUN,-30),(1040,240,CORAL,40),(1120,330,FOREST,-15),(470,470,FOREST,60),(1130,480,SUN,10),(640,190,FOREST,-50),(980,180,SUN,25)])
ART['how-to-celebrate-small-wins'] = ('clay', f'''
{conf}
<rect x="788" y="300" width="24" height="90" rx="6" fill="{PAPER}"/>
<rect x="788" y="300" width="24" height="90" rx="6" {Lw(5)}/>
<path d="M800 240 c18 18 18 40 0 50 c-18 -10 -18 -32 0 -50 z" fill="{CORAL}"/>
<path d="M650 560 c-40 0 -50-60 0-70 c0-60 70-80 100-50 c30-40 110-30 110 30 c50 0 60 70 10 90 z" fill="{PAPER}"/>
<path d="M650 560 c-40 0 -50-60 0-70 c0-60 70-80 100-50 c30-40 110-30 110 30 c50 0 60 70 10 90 z" {L}/>
<path d="M650 560 h270 L890 710 H680 z" fill="{SUN}"/>
<path d="M650 560 h270 L890 710 H680 z" {L}/>
<path d="M715 565 l10 140 M785 565 v145 M855 565 l-10 140" {Lw(4)}/>
{horizon(712, 400, 1200)}
''', 'Line drawing of a cupcake with a single lit candle surrounded by confetti')

# 18 Thank-you note — envelope, sun stamp, pen
ART['how-to-write-a-thank-you-note'] = ('clay', f'''
<rect x="540" y="320" width="520" height="320" rx="10" fill="{PAPER}"/>
<rect x="540" y="320" width="520" height="320" rx="10" {L}/>
<path d="M540 330 L800 500 L1060 330" {L}/>
<rect x="955" y="345" width="75" height="88" fill="{SUN}"/>
<rect x="955" y="345" width="75" height="88" {Lw(5)} stroke-dasharray="8 6"/>
<circle cx="992" cy="389" r="20" fill="{CORAL}"/>
<path d="M590 590 h150 M590 615 h100" {Lw(5)} stroke-opacity="0.5"/>
<path d="M1020 720 L1250 520 l22 24 L1042 744 z M1020 720 l-18 36 l40 -12" {L}/>
''', 'Line drawing of an envelope with a sun stamp and a pen resting beside it')

# 19 Best thing jar — mason jar of folded notes
slips = ''.join(f'<rect x="{x}" y="{y}" width="60" height="34" rx="4" fill="{c}" stroke="{INK}" stroke-width="4" transform="rotate({r} {x+30} {y+17})"/>' for x, y, c, r in [(720,620,PAPER,8),(800,615,SUN,-10),(745,580,CORAL,15),(820,570,PAPER,-5),(735,535,SUN,-20),(810,525,CORAL,6),(770,490,PAPER,12)])
ART['family-best-thing-jar'] = ('clay', f'''
{rays(1010, 270, 0, 28, 4, 45)}{rays(600, 330, 0, 22, 4, 0)}{rays(1060, 420, 0, 18, 4, 0)}
<path d="M690 330 V640 a60 60 0 0 0 60 60 h100 a60 60 0 0 0 60 -60 V330" fill="{PAPER}" fill-opacity="0.6"/>
{slips}
<path d="M690 330 V640 a60 60 0 0 0 60 60 h100 a60 60 0 0 0 60 -60 V330" {L}/>
<rect x="680" y="270" width="240" height="60" rx="10" fill="{CORAL}"/>
<rect x="680" y="270" width="240" height="60" rx="10" {L}/>
<path d="M735 390 v120" {Lw(5)} stroke-opacity="0.4"/>
{horizon(702, 450, 1150)}
''', 'Line drawing of a glass jar full of folded paper notes with a coral lid and little sparkles')

# 20 Kids before the game — ball, goal, sun
ART['how-to-encourage-kids-before-a-game'] = ('clay', f'''
{sun(1150, 280, 46)}
<path d="M360 690 V400 H660 V690" {L}/>
<path d="M410 400 V690 M460 400 V690 M510 400 V690 M560 400 V690 M610 400 V690 M360 460 H660 M360 520 H660 M360 580 H660 M360 640 H660" {Lw(3)} stroke-opacity="0.35"/>
<circle cx="880" cy="580" r="110" fill="{PAPER}"/>
<circle cx="880" cy="580" r="110" {L}/>
<path d="M880 545 l34 25 l-13 40 h-42 l-13 -40 z" fill="{INK}"/>
<path d="M880 545 V478 M914 570 l62 -20 M901 610 l38 52 M859 610 l-38 52 M846 570 l-62 -20" {Lw(5)}/>
<path d="M250 692 H1350" {L}/>
<path d="M300 692 l10 -22 l10 22 M1240 692 l10 -22 l10 22 M1010 692 l8 -18 l8 18" {Lw(5)}/>
''', 'Line drawing of a soccer ball in front of a goal with a coral sun in the sky')

# 21 Sample origin essay — alarm clock at sunrise
ART['the-morning-i-stopped-rehearsing-the-worst'] = ('sand', f'''
{arcs(800, 700, (420, 330, 250))}
{horizon()}
<circle cx="800" cy="470" r="165" fill="{PAPER}"/>
<circle cx="800" cy="470" r="165" {L}/>
<path d="M800 470 V375 M800 470 L870 505" {L}/>
<circle cx="800" cy="470" r="10" fill="{INK}"/>
<path d="M650 345 a70 70 0 0 1 90 -75 z M950 345 a70 70 0 0 0 -90 -75 z" fill="{CORAL}"/>
<path d="M650 345 a70 70 0 0 1 90 -75 z M950 345 a70 70 0 0 0 -90 -75 z" {L}/>
<path d="M700 610 L665 670 M900 610 L935 670" {L}/>
{rays(800, 470, 190, 215, 12, 0, CORAL, 5, only_top=True)}
''', 'Line drawing of an old-fashioned alarm clock with coral bells, set against a rising sun')


# Types of game players — a die, a trivia card, a pawn and a party hat
ART['types-of-game-players'] = ('sage', f'''
{sun(1180, 250, 34)}
<g transform="rotate(-12 520 560)">
<rect x="440" y="480" width="160" height="160" rx="28" fill="{PAPER}"/>
<rect x="440" y="480" width="160" height="160" rx="28" {L}/>
<circle cx="480" cy="520" r="12" fill="{INK}"/><circle cx="520" cy="560" r="12" fill="{CORAL}"/><circle cx="560" cy="600" r="12" fill="{INK}"/>
</g>
<g transform="rotate(6 760 460)">
<rect x="680" y="330" width="170" height="240" rx="16" fill="{SUN}"/>
<rect x="680" y="330" width="170" height="240" rx="16" {L}/>
<path d="M738 420 a28 28 0 1 1 42 24 c-10 6-14 12-14 24" {L}/>
<circle cx="766" cy="500" r="7" fill="{INK}"/>
</g>
<path d="M930 690 h150 M948 690 c0-40 20-60 40-80 c-22-6-26-40 0-48 a32 32 0 1 1 30 0 c26 8 22 42 0 48 c20 20 40 40 40 80" fill="{PAPER}"/>
<path d="M930 690 h150 M948 690 c0-40 20-60 40-80 c-22-6-26-40 0-48 a32 32 0 1 1 30 0 c26 8 22 42 0 48 c20 20 40 40 40 80" {L}/>
<path d="M1110 520 L1190 380 L1240 530 z" fill="{CORAL}"/>
<path d="M1110 520 L1190 380 L1240 530 z" {L}/>
<circle cx="1190" cy="372" r="14" fill="{SUN}" stroke="{INK}" stroke-width="5"/>
{horizon(705, 300, 1300)}
''', 'Line drawing of a game night: a die, a yellow question card, a game pawn and a coral party hat')


# --- Dec 2026 batch ---
# Holiday gatherings — a wreath on a door with a coral bow
_leaves = ''.join(f'<path d="M{800+120*math.cos(math.radians(a)):.1f} {440+120*math.sin(math.radians(a)):.1f} l{18*math.cos(math.radians(a+60)):.1f} {18*math.sin(math.radians(a+60)):.1f}" {Lw(6)}/>' for a in range(0, 360, 20))
ART['how-to-enjoy-family-holidays-without-stress'] = ('sand', f"""
<rect x="620" y="200" width="360" height="510" fill="{PAPER}"/>
<rect x="620" y="200" width="360" height="510" {L}/>
<circle cx="940" cy="470" r="9" fill="{INK}"/>
<circle cx="800" cy="440" r="120" fill="none" stroke="{FOREST}" stroke-width="34"/>
<circle cx="800" cy="440" r="120" {Lw(5)}/>
{_leaves}
<path d="M760 560 l40 -28 l40 28 l-12 60 l-28 -32 l-28 32 z" fill="{CORAL}"/>
<path d="M760 560 l40 -28 l40 28" {L}/>
<circle cx="760" cy="385" r="9" fill="{SUN}"/><circle cx="860" cy="360" r="9" fill="{CORAL}"/><circle cx="890" cy="470" r="9" fill="{SUN}"/><circle cx="700" cy="480" r="9" fill="{CORAL}"/>
{horizon(712, 300, 1300)}
""", 'Line drawing of a front door with a green wreath, a coral bow and little berries')

# Holiday toast — two glasses clinking with sparkles
ART['holiday-toast-ideas'] = ('clay', f"""
<g transform="rotate(-14 690 480)">
<path d="M620 300 h140 l-10 150 a60 60 0 0 1 -120 0 z" fill="{SUN}" fill-opacity="0.8"/>
<path d="M620 300 h140 l-10 150 a60 60 0 0 1 -120 0 z" {L}/>
<path d="M690 510 v150 M640 660 h100" {L}/>
</g>
<g transform="rotate(14 910 480)">
<path d="M840 300 h140 l-10 150 a60 60 0 0 1 -120 0 z" fill="{CORAL}" fill-opacity="0.85"/>
<path d="M840 300 h140 l-10 150 a60 60 0 0 1 -120 0 z" {L}/>
<path d="M910 510 v150 M860 660 h100" {L}/>
</g>
{rays(800, 250, 20, 56, 8, 0, INK, 6)}
{rays(600, 220, 0, 22, 4, 45)}{rays(1010, 210, 0, 22, 4, 45)}
{horizon(712, 400, 1200)}
""", 'Line drawing of two glasses, one yellow and one coral, clinking together with sparkles above')

# Winter party — mug of cocoa with marshmallows and snowflakes
_flakes = ''.join(rays(x, y, 0, r, 6, 0, INK, 4) for x, y, r in [(470, 260, 26), (1140, 300, 30), (560, 470, 18), (1080, 520, 20), (1230, 200, 16), (380, 400, 16)])
ART['winter-party-ideas-at-home'] = ('butter', f"""
{_flakes}
<path d="M640 400 h300 v150 a110 110 0 0 1 -110 110 h-80 a110 110 0 0 1 -110 -110 z" fill="{CORAL}"/>
<path d="M640 400 h300 v150 a110 110 0 0 1 -110 110 h-80 a110 110 0 0 1 -110 -110 z" {L}/>
<path d="M940 440 h34 a50 50 0 0 1 0 100 h-44" {L}/>
<ellipse cx="790" cy="400" rx="150" ry="18" fill="#8A5A3C"/>
<rect x="700" y="372" width="44" height="34" rx="8" fill="{PAPER}" stroke="{INK}" stroke-width="5"/>
<rect x="770" y="365" width="44" height="34" rx="8" fill="{PAPER}" stroke="{INK}" stroke-width="5"/>
<rect x="836" y="374" width="44" height="34" rx="8" fill="{PAPER}" stroke="{INK}" stroke-width="5"/>
<path d="M740 330 c-30-40 30-60 0-100 M840 330 c-30-40 30-60 0-100" {L}/>
<path d="M560 712 h480" {L}/>
""", 'Line drawing of a coral mug of hot cocoa topped with marshmallows, with snowflakes falling around it')

# Things to tell someone you admire — a gift tag with a sun
ART['things-to-tell-someone-you-admire'] = ('clay', f"""
<path d="M700 220 c40 -40 120 -40 160 10" {L} stroke-dasharray="2 14"/>
<path d="M600 300 h330 l120 140 l-120 140 h-330 z" fill="{PAPER}"/>
<path d="M600 300 h330 l120 140 l-120 140 h-330 z" {L}/>
<circle cx="960" cy="440" r="18" fill="#E9D7BF" stroke="{INK}" stroke-width="6"/>
<circle cx="760" cy="440" r="56" fill="{CORAL}"/>
{rays(760, 440, 74, 100, 8, 22.5)}
<path d="M660 640 h300 M700 680 h220" {Lw(5)} stroke-opacity="0.5"/>
""", 'Line drawing of a paper gift tag with a coral sun drawn on it')

# Make friends as an adult — a bench with two cups and a sun
ART['how-to-make-friends-as-an-adult'] = ('sand', f"""

{horizon()}
<path d="M480 540 h640 M480 600 h640 M520 600 v100 M1080 600 v100 M500 480 h600" {L}/>
<path d="M520 480 v60 M1080 480 v60" {L}/>
<path d="M700 500 h60 v-10 M840 500 h60 v-10" fill="none"/>
<path d="M690 470 h56 l-6 70 h-44 z" fill="{PAPER}"/><path d="M690 470 h56 l-6 70 h-44 z" {L}/>
<path d="M860 470 h56 l-6 70 h-44 z" fill="{SUN}"/><path d="M860 470 h56 l-6 70 h-44 z" {L}/>
<path d="M710 440 c-16-20 16-30 0-52 M880 440 c-16-20 16-30 0-52" {Lw(5)}/>
{sun(1160, 260, 40)}
""", 'Line drawing of a park bench with two cups of coffee side by side and a sun rising behind')

# Holiday conversation starters — fanned question cards
def _card(x, y, r, fill):
    return (f'<g transform="rotate({r} {x+90} {y+130})"><rect x="{x}" y="{y}" width="180" height="260" rx="16" fill="{fill}"/>'
            f'<rect x="{x}" y="{y}" width="180" height="260" rx="16" {L}/>'
            f'<path d="M{x+64} {y+100} a26 26 0 1 1 40 22 c-10 6-14 12-14 24" {L}/><circle cx="{x+90}" cy="{y+180}" r="7" fill="{INK}"/></g>')
ART['holiday-conversation-starters-for-family'] = ('sage', f"""
{_card(560, 290, -16, PAPER)}{_card(710, 260, 0, SUN)}{_card(860, 290, 16, CORAL)}
{rays(800, 200, 0, 26, 4, 45)}{rays(560, 250, 0, 18, 4, 0)}{rays(1060, 250, 0, 18, 4, 0)}
{horizon(712, 400, 1200)}
""", 'Line drawing of three question cards fanned out in white, yellow and coral')

# Lonely at the holidays — a long table with one chair pulled out and waiting
def _chair(x, flip=1, out=0):
    return (f'<g transform="translate({out} 0)"><path d="M{x} 560 h{110*flip} M{x} 560 V380 M{x} 560 V700 M{x+110*flip} 560 V700" {L}/></g>')
ART['how-to-help-someone-lonely-during-the-holidays'] = ('sand', f"""
{sun(800, 240, 40)}
<rect x="430" y="470" width="740" height="40" fill="{PAPER}"/>
<rect x="430" y="470" width="740" height="40" {L}/>
<path d="M480 510 V700 M1120 510 V700" {L}/>
<path d="M600 470 v-60 M800 470 v-70 M1000 470 v-60" {Lw(10)}/>
<path d="M600 398 c-14 -18 -6 -36 0 -46 c6 10 14 28 0 46 z M800 388 c-14 -18 -6 -36 0 -46 c6 10 14 28 0 46 z M1000 398 c-14 -18 -6 -36 0 -46 c6 10 14 28 0 46 z" fill="{SUN}" stroke="{INK}" stroke-width="4"/>
{_chair(330, 1)}
<rect x="1260" y="546" width="130" height="18" rx="6" fill="{CORAL}"/>
{_chair(1270, -1, 120)}
{horizon(712, 220, 1420)}
""", 'Line drawing of a holiday table with candles and two chairs, one pulled out with a coral cushion, under a small coral sun')

# New holiday traditions — three candles of different heights with a sun above
def _candle(x, h, fill):
    top = 680 - h
    return (f'<rect x="{x-40}" y="{top}" width="80" height="{h}" fill="{fill}"/><rect x="{x-40}" y="{top}" width="80" height="{h}" {L}/>'
            f'<path d="M{x} {top} v-24" {Lw(5)}/><path d="M{x} {top-30} c-22 -26 -10 -54 0 -70 c10 16 22 44 0 70 z" fill="{SUN}" stroke="{INK}" stroke-width="5"/>')
ART['new-holiday-traditions-to-start'] = ('butter', f"""
{sun(800, 220, 36)}
{_candle(620, 200, PAPER)}{_candle(800, 290, CORAL)}{_candle(980, 150, PAPER)}
<path d="M500 690 h600" {L}/>
{rays(460, 380, 0, 20, 4, 45)}{rays(1140, 360, 0, 20, 4, 45)}
""", 'Line drawing of three lit candles of different heights, the tallest coral, with a small sun above them')

# Christmas Day reflection — a window at dawn, sun rising behind it, one candle on the sill
ART['christmas-day-reflection'] = ('sand', f"""
<rect x="560" y="230" width="480" height="420" fill="{BG['butter']}"/>
{arcs(800, 560, (200, 150, 100))}
<circle cx="800" cy="560" r="70" fill="{CORAL}"/>
{rays(800, 560, 88, 114, 8, 22.5, only_top=True)}
<rect x="560" y="230" width="480" height="420" {L}/>
<path d="M800 230 V650 M560 440 H1040" {Lw(10)}/>
<path d="M520 650 h560 v34 h-560 z" fill="{PAPER}"/><path d="M520 650 h560 v34 h-560 z" {L}/>
<rect x="955" y="570" width="44" height="80" fill="{PAPER}"/><rect x="955" y="570" width="44" height="80" {Lw(6)}/>
<path d="M977 570 v-16" {Lw(5)}/><path d="M977 548 c-16 -20 -8 -40 0 -52 c8 12 16 32 0 52 z" fill="{SUN}" stroke="{INK}" stroke-width="5"/>
""", 'Line drawing of a window at dawn with a small coral sun rising behind it and a single lit candle on the sill')

# New year reflection questions — open notebook and pencil, sun rising behind
ART['new-year-reflection-questions'] = ('butter', f"""
{arcs(800, 520, (330, 260, 190))}
{sun(800, 330, 52)}
{horizon(520, 300, 1300)}
<path d="M800 470 C700 430 580 430 500 450 V700 C580 680 700 680 800 720 Z" fill="{PAPER}"/>
<path d="M800 470 C900 430 1020 430 1100 450 V700 C1020 680 900 680 800 720 Z" fill="{PAPER}"/>
<path d="M800 470 C700 430 580 430 500 450 V700 C580 680 700 680 800 720 Z" {L}/>
<path d="M800 470 C900 430 1020 430 1100 450 V700 C1020 680 900 680 800 720 Z" {L}/>
<path d="M560 520 h170 M560 570 h170 M560 620 h120 M870 520 h170 M870 570 h130" {Lw(5)} stroke-opacity="0.5"/>
<g transform="rotate(-35 1010 620)"><rect x="930" y="604" width="190" height="32" fill="{SUN}"/><rect x="930" y="604" width="190" height="32" {Lw(6)}/>
<path d="M930 604 l-36 16 l36 16" fill="{PAPER}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/></g>
""", 'Line drawing of an open notebook with a pencil, and a coral sun rising over the horizon behind it')

# New Year's Eve at home — two glasses clinking under a clock near midnight
def _glass(x, tilt, fill):
    return (f'<g transform="rotate({tilt} {x} 690)"><path d="M{x-48} 430 h96 l-12 130 a36 36 0 0 1 -72 0 z" fill="{fill}"/>'
            f'<path d="M{x-48} 430 h96 l-12 130 a36 36 0 0 1 -72 0 z" {L}/><path d="M{x} 596 V690 M{x-44} 690 h88" {L}/></g>')
ART['new-years-eve-party-ideas-at-home'] = ('sage', f"""
<circle cx="1110" cy="300" r="84" fill="{PAPER}"/><circle cx="1110" cy="300" r="84" {L}/>
<path d="M1110 300 V236 M1110 300 L1098 240" {Lw(8)}/>
<circle cx="1110" cy="300" r="9" fill="{CORAL}"/>
{_glass(700, 12, SUN)}{_glass(900, -12, CORAL)}
{rays(800, 400, 22, 50, 7, 205, only_top=True)}
{rays(500, 330, 0, 26, 8, 0, color=CORAL, w=5)}{rays(640, 250, 0, 18, 8, 22.5, color=SUN, w=5)}
{rays(540, 560, 0, 18, 4, 45)}{rays(1060, 560, 0, 18, 4, 45)}
{horizon(712, 400, 1200)}
""", "Line drawing of two glasses clinking beside a round clock near midnight, with small coral and yellow bursts around them")

# Alternative to resolutions — a notepad of crossed-out lines beside one rising sun
ART['alternative-to-new-years-resolutions'] = ('sand', f"""
<rect x="430" y="280" width="320" height="400" rx="14" fill="{PAPER}"/>
<rect x="430" y="280" width="320" height="400" rx="14" {L}/>
<path d="M480 260 v44 M590 260 v44 M700 260 v44" {L}/>
<path d="M480 380 h220 M480 440 h200 M480 500 h220 M480 560 h170" {Lw(10)} stroke-opacity="0.25"/>
<path d="M466 392 L714 370 M466 452 L694 430 M466 512 L714 490 M466 570 L664 552" fill="none" stroke="{CORAL}" stroke-width="6" stroke-linecap="round"/>
{arcs(1040, 700, (250, 190, 130))}
<circle cx="1040" cy="700" r="80" fill="{CORAL}"/>
{rays(1040, 700, 100, 130, 8, 22.5, only_top=True)}
<rect x="0" y="702" width="1600" height="198" fill="{BG['sand']}"/>
{horizon(700, 300, 1300)}
""", 'Line drawing of a notepad with its lines crossed out beside a coral sun rising over the horizon')

# Reconnect with an old friend — two phones far apart joined by a dotted arc
def _phone(x, y, fill):
    return (f'<rect x="{x}" y="{y}" width="170" height="320" rx="28" fill="{PAPER}"/><rect x="{x}" y="{y}" width="170" height="320" rx="28" {L}/>'
            f'<path d="M{x+60} {y+26} h50" {Lw(5)}/><rect x="{x+24}" y="{y+90}" width="110" height="44" rx="18" fill="{fill}"/>'
            f'<rect x="{x+24}" y="{y+90}" width="110" height="44" rx="18" {Lw(5)}/>')
ART['how-to-reconnect-with-an-old-friend'] = ('sage', f"""
{sun(800, 560, 44)}
{_phone(360, 360, SUN)}{_phone(1070, 360, CORAL)}
<path d="M450 340 C560 120 1040 120 1150 340" fill="none" stroke="{CORAL}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 22"/>
{horizon(712, 300, 1300)}
""", 'Line drawing of two phones far apart joined by a dotted coral arc, with a small sun rising between them')

# Supper club — soup pot beside a calendar page with one date circled
ART['how-to-start-a-supper-club'] = ('butter', f"""
<path d="M560 440 c-26-34 26-52 0-86 M640 430 c-26-34 26-52 0-86" {L}/>
<ellipse cx="600" cy="500" rx="170" ry="20" fill="{CORAL}"/>
<path d="M430 500 h340 v120 a60 60 0 0 1 -60 60 h-220 a60 60 0 0 1 -60 -60 z" fill="{PAPER}"/>
<path d="M430 500 h340 v120 a60 60 0 0 1 -60 60 h-220 a60 60 0 0 1 -60 -60 z" {L}/>
<path d="M412 500 h376 M430 540 h-36 M770 540 h36" {L}/>
<rect x="880" y="300" width="300" height="380" rx="18" fill="{PAPER}"/>
<rect x="880" y="300" width="300" height="380" rx="18" {L}/>
<path d="M880 370 H1180 M950 280 v40 M1110 280 v40" {L}/>
{''.join(f'<circle cx="{930+(i%4)*67}" cy="{430+(i//4)*70}" r="12" fill="none" stroke="{INK}" stroke-width="4" stroke-opacity="0.45"/>' for i in range(12) if i != 5)}
<circle cx="997" cy="500" r="26" fill="{CORAL}"/>
<circle cx="997" cy="500" r="40" fill="none" stroke="{INK}" stroke-width="5"/>
{sun(1240, 230, 34)}
<path d="M360 712 h880" {L}/>
""", 'Line drawing of a soup pot with steam beside a calendar page with one date circled in coral')

# Side-scroller — a simple platform level: stepped blocks, a dotted jump arc, coins, a coral flag
def _block(x, y, s=80, fill=PAPER):
    return f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{fill}"/><rect x="{x}" y="{y}" width="{s}" height="{s}" {Lw(6)}/>'
def _coin(cx, cy):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="18" ry="26" fill="{SUN}"/><ellipse cx="{cx}" cy="{cy}" rx="18" ry="26" {Lw(5)}/>'
ART['what-kind-of-player-are-you-in-life'] = ('sage', f"""
{sun(1180, 240, 40)}
{_block(300, 620)}{_block(380, 620)}{_block(380, 540)}
{_block(640, 420, fill=SUN)}{_block(720, 420)}{_block(800, 420, fill=SUN)}
{_block(1000, 620)}{_block(1000, 540)}{_block(1080, 620)}
{_coin(680, 340)}{_coin(760, 340)}{_coin(840, 340)}{_coin(560, 560)}
<path d="M420 520 C480 300 600 300 650 400" fill="none" stroke="{CORAL}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 22"/>
<path d="M890 420 C950 360 1000 420 1040 520" fill="none" stroke="{CORAL}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 22"/>
<path d="M1260 700 V360" {L}/>
<path d="M1260 370 l-110 40 l110 40 z" fill="{CORAL}"/><path d="M1260 370 l-110 40 l110 40 z" {Lw(6)}/>
<circle cx="1260" cy="352" r="12" fill="{INK}"/>
{horizon(700, 250, 1350)}
""", 'Line drawing of a simple platform game level with stepped blocks, a dotted jump arc, yellow coins and a coral flag at the end')

# Game night — cards, dice, a sand timer and a bowl of snacks, small sun above
def _die(x, y, tilt, pips):
    p = ''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="9" fill="{INK}"/>' for dx, dy in pips)
    return (f'<g transform="rotate({tilt} {x+50} {y+50})"><rect x="{x}" y="{y}" width="100" height="100" rx="16" fill="{PAPER}"/>'
            f'<rect x="{x}" y="{y}" width="100" height="100" rx="16" {Lw(6)}/>{p}</g>')
ART['game-night-ideas-for-adults'] = ('clay', f"""
{sun(800, 230, 38)}
<g transform="rotate(-10 470 520)"><rect x="380" y="400" width="180" height="250" rx="16" fill="{PAPER}"/><rect x="380" y="400" width="180" height="250" rx="16" {L}/></g>
<g transform="rotate(6 520 520)"><rect x="430" y="400" width="180" height="250" rx="16" fill="{PAPER}"/><rect x="430" y="400" width="180" height="250" rx="16" {L}/>
<circle cx="520" cy="525" r="34" fill="{CORAL}"/></g>
{_die(680, 560, -12, [(25,25),(75,75)])}{_die(810, 580, 14, [(25,25),(50,50),(75,75)])}
<path d="M960 380 h120 M960 680 h120 M975 380 c0 90 45 110 45 150 c0 40 -45 60 -45 150 M1065 380 c0 90 -45 110 -45 150 c0 40 45 60 45 150" {L}/>
<path d="M990 640 c10 -30 50 -30 60 0 z" fill="{SUN}"/>
<path d="M1130 600 h200 a100 100 0 0 1 -200 0 z" fill="{CORAL}"/><path d="M1130 600 h200 a100 100 0 0 1 -200 0 z" {L}/>
<circle cx="1180" cy="586" r="14" fill="{SUN}"/><circle cx="1225" cy="580" r="14" fill="{SUN}"/><circle cx="1270" cy="588" r="14" fill="{SUN}"/>
{horizon(712, 300, 1350)}
""", 'Line drawing of a game table with a deck of cards, two dice, a yellow sand timer and a coral bowl of snacks, with a small sun above')

def svg(slug):
    bg, body, _ = ART[slug]
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="{BG[bg]}"/>{body}</svg>'

if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    meta = {}
    for slug, (bg, body, alt) in ART.items():
        open(os.path.join(out, slug + '.svg'), 'w').write(svg(slug))
        meta[slug] = alt
    json.dump(meta, open(os.path.join(out, 'alts.json'), 'w'), indent=1)
    print(len(ART), 'covers')
